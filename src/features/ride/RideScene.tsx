import { useEffect, useMemo, useRef, type RefObject } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { Hedgehog, type Pose } from './Hedgehog';
import { COUNTER, ROUTES, STOP, spotAt, type RideId } from './path';

export interface Sale {
  start: number;
  ok: boolean;
}
interface Props {
  id: RideId;
  /** Pantallas bajadas desde que la escena toca el borde de arriba. */
  scroll: RefObject<number>;
  sale: RefObject<Sale | null>;
  stock: number;
  onLost(): void;
}
const { lerp, clamp, damp, smoothstep } = THREE.MathUtils;
const FORWARD = new THREE.Vector3(0, 0, 1);

function Pipe({ id }: { id: RideId }) {
  const { tube, color } = ROUTES[id];
  const wall = useMemo(
    () => new THREE.TubeGeometry(tube, 260, 0.62, 24),
    [tube],
  );
  useEffect(() => () => wall.dispose(), [wall]);
  const rings = useMemo(() => {
    const count = Math.round(tube.getLength() / 3.2);
    return Array.from({ length: count + 1 }, (_, i) => {
      const t = i / count;
      return {
        position: tube.getPointAt(t),
        quaternion: new THREE.Quaternion().setFromUnitVectors(
          FORWARD,
          tube.getTangentAt(Math.min(t, 0.9999)),
        ),
      };
    });
  }, [tube]);
  return (
    <group>
      <mesh geometry={wall}>
        <meshStandardMaterial
          color={color}
          side={THREE.BackSide}
          roughness={0.6}
        />
      </mesh>
      <mesh geometry={wall} renderOrder={3}>
        <meshStandardMaterial
          color="#cfe6ff"
          transparent
          opacity={0.14}
          roughness={0.1}
          depthWrite={false}
        />
      </mesh>
      {rings.map((ring, i) => (
        <mesh key={i} {...ring}>
          <torusGeometry args={[0.66, 0.085, 10, 32]} />
          <meshStandardMaterial
            color="#dcebf8"
            roughness={0.35}
            metalness={0.2}
          />
        </mesh>
      ))}
    </group>
  );
}
function Laptop({ scale }: { scale: number }) {
  const shell = (
    <meshStandardMaterial color="#c9d3dd" roughness={0.4} metalness={0.4} />
  );
  return (
    <group scale={scale}>
      <mesh position={[0, 0.03, 0]}>
        <boxGeometry args={[0.72, 0.06, 0.48]} />
        {shell}
      </mesh>
      <group position={[0, 0.06, -0.23]} rotation-x={-0.22}>
        <mesh position={[0, 0.24, 0]}>
          <boxGeometry args={[0.72, 0.48, 0.04]} />
          {shell}
        </mesh>
        <mesh position={[0, 0.24, 0.025]}>
          <planeGeometry args={[0.64, 0.4]} />
          <meshBasicMaterial color="#ff4655" />
        </mesh>
        <mesh position={[-0.1, 0.27, 0.027]}>
          <planeGeometry args={[0.32, 0.05]} />
          <meshBasicMaterial color="#fff" />
        </mesh>
      </group>
    </group>
  );
}
interface StoreParts {
  gift: RefObject<THREE.Group | null>;
  light: RefObject<THREE.MeshBasicMaterial | null>;
}
/** El mostrador, con tantos portátiles como diga el C#. */
function Store({ stock, gift, light }: StoreParts & { stock: number }) {
  return (
    <group position={[0, -5.62, 0]}>
      <mesh position={[0, -0.12, 0]}>
        <boxGeometry args={[6.6, 0.24, 2.1]} />
        <meshStandardMaterial color="#24303b" roughness={0.7} />
      </mesh>
      <mesh position={[0, 0.02, 1]}>
        <boxGeometry args={[6.6, 0.05, 0.06]} />
        <meshBasicMaterial color="#ff4655" />
      </mesh>
      <group position={[1.75, 0, -0.1]}>
        <mesh position={[0, 0.36, 0]}>
          <boxGeometry args={[1.5, 0.72, 1]} />
          <meshStandardMaterial color="#e9eef3" roughness={0.6} />
        </mesh>
        <mesh position={[0, 0.36, 0.51]}>
          <planeGeometry args={[1.2, 0.12]} />
          <meshBasicMaterial ref={light} color="#5b6b7a" />
        </mesh>
        <mesh position={[0, 1.1, -0.95]}>
          <boxGeometry args={[2.3, 2.2, 0.12]} />
          <meshStandardMaterial color="#22303d" />
        </mesh>
        {[0, 1, 2].map((i) => (
          <group key={i} position={[(i - 1) * 0.72, 1.32, -0.42]}>
            <mesh position={[0, -0.03, 0]}>
              <boxGeometry args={[0.66, 0.05, 0.4]} />
              <meshStandardMaterial color="#4a5d6e" />
            </mesh>
            {i < stock && <Laptop scale={0.78} />}
          </group>
        ))}
      </group>
      <group ref={gift} visible={false}>
        <Laptop scale={0.9} />
      </group>
    </group>
  );
}
/** El erizo va al mostrador; con venta salta, sin ella rebota y vuelve. */
function sell(sale: Sale, pose: Pose, { gift, light }: StoreParts): boolean {
  const t = (performance.now() - sale.start) / 1000;
  const go = clamp(t / 0.55, 0, 1);
  const back = clamp((t - (sale.ok ? 1.5 : 0.85)) / 0.6, 0, 1);
  const returning = back > 0 && back < 1;
  const x = lerp(STOP.x, COUNTER, smoothstep(go, 0, 1));
  pose.pos.set(
    lerp(x, STOP.x, back),
    STOP.y,
    0.35 * Math.sin(Math.PI * Math.min(go, 1 - back)),
  );
  pose.speed = go < 1 || returning ? 4 : 0;
  pose.dir = returning ? -1 : 1;
  if (t > 0.55) light.current?.color.set(sale.ok ? '#3ddc84' : '#ff3344');
  if (sale.ok && t > 0.6 && t < 1.4)
    pose.hop = Math.abs(Math.sin((t - 0.6) * 7.8)) * 0.35;
  if (!sale.ok && t > 0.55 && back < 1) {
    pose.roll = 1;
    pose.dist -= (t - 0.55) * 9;
    pose.hop = Math.abs(Math.sin((t - 0.55) * 6)) * 0.55 * (1 - back);
  }
  const box = gift.current;
  const f = clamp((t - 0.6) / 1.3, 0, 1);
  if (box) {
    box.visible = sale.ok && f > 0 && f < 1;
    box.position.set(
      lerp(1.75, 3.6, f),
      1.3 + Math.sin(f * Math.PI) * 0.9 - f * 0.85,
      0.1 * f,
    );
    box.scale.setScalar(1 - 0.45 * f);
    box.rotation.y = f * 6;
  }
  return t > 2.4;
}
const target = new THREE.Vector3();
function World({ id, scroll, sale, stock }: Props) {
  const { camera, size, scene } = useThree();
  const gift = useRef<THREE.Group>(null);
  const light = useRef<THREE.MeshBasicMaterial>(null);
  const eased = useRef<number | null>(null);
  const travelled = useRef(0);
  const look = useRef<THREE.Vector3 | null>(null);
  const pose = useRef<Pose>({
    pos: new THREE.Vector3(),
    dir: 1,
    roll: 0,
    dist: 0,
    speed: 0,
    hop: 0,
  });
  const [mood, tint, columns] = useMemo(
    () => [
      ROUTES[id].mood.map((c) => new THREE.Color(c)),
      new THREE.Color(),
      new THREE.MeshBasicMaterial(),
    ],
    [id],
  );
  useEffect(() => () => columns.dispose(), [columns]);
  useFrame((_, delta) => {
    const d = Math.min(delta, 0.05);
    const s = (eased.current =
      eased.current === null
        ? scroll.current
        : damp(eased.current, scroll.current, 7, d));
    const p = pose.current;
    const { shop, dir, roll, dist } = spotAt(id, s, p.pos);
    Object.assign(p, { dir, roll, dist, hop: 0 });
    p.speed = (dist - travelled.current) / d;
    travelled.current = dist;
    light.current?.color.set('#5b6b7a');
    if (sale.current && shop === 1) {
      if (sell(sale.current, p, { gift, light })) sale.current = null;
    } else if (gift.current) gift.current.visible = false;

    const { arrive } = ROUTES[id];
    const half = arrive * 0.45;
    if (s < half) tint.lerpColors(mood[0]!, mood[1]!, smoothstep(s, 0, half));
    else
      tint.lerpColors(
        mood[1]!,
        mood[2]!,
        smoothstep(s, half, id === 'smart' ? arrive : 1),
      );
    const aspect = size.width / size.height;
    const tall = aspect < 1;
    const z = tall
      ? lerp(10.5, 18.5 * Math.max(1, 0.46 / aspect), shop)
      : lerp(9, 10.9 * Math.max(1, 1.6 / aspect), shop);
    scene.background = tint;
    if (scene.fog instanceof THREE.Fog) {
      scene.fog.color.copy(tint);
      scene.fog.near = z + 3;
      scene.fog.far = z + 15;
    }
    columns.color.copy(tint).multiplyScalar(0.78);

    target.set(
      lerp(p.pos.x, 0, shop),
      lerp(p.pos.y, -4.7, shop),
      lerp(p.pos.z, 0, shop),
    );
    if (tall) target.y -= 3.4 * shop;
    else target.x -= 2.5 * shop;
    look.current ??= target.clone();
    look.current.lerp(target, 1 - Math.exp(-8 * d));
    camera.position.set(
      look.current.x + (1 - shop) * 1.2,
      look.current.y + lerp(1.1, 0.9, shop),
      look.current.z + z,
    );
    camera.lookAt(look.current);
  });
  return (
    <>
      <fog attach="fog" args={['#0e1318', 11, 26]} />
      <hemisphereLight args={['#dcebf8', '#26405a', 1.6]} />
      <directionalLight position={[4, 14, 9]} intensity={2.2} />
      {Array.from({ length: 9 }, (_, i) => (
        <mesh
          key={i}
          position={[-16 + i * 4.2 + (i % 2), 0, -7 - (i % 3) * 2.5]}
          material={columns}
        >
          <cylinderGeometry args={[0.7, 0.7, 70, 18]} />
        </mesh>
      ))}
      <Pipe id={id} />
      {id === 'smart' && <Store stock={stock} gift={gift} light={light} />}
      <Hedgehog pose={pose} />
    </>
  );
}
export default function RideScene(props: Props) {
  const { onLost } = props;
  return (
    <Canvas
      flat
      dpr={[1, 1.6]}
      camera={{ fov: 38, position: [0, 0, 9] }}
      onCreated={({ gl }) =>
        gl.domElement.addEventListener('webglcontextlost', (event) => {
          // Al desmontar también se pierde el contexto: solo cuenta en pantalla.
          if (gl.domElement.isConnected) {
            event.preventDefault();
            onLost();
          }
        })
      }
    >
      <World {...props} />
    </Canvas>
  );
}
