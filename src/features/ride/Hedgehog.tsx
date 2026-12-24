import { useLayoutEffect, useMemo, useRef, type RefObject } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

export interface Pose {
  pos: THREE.Vector3;
  dir: 1 | -1;
  roll: number;
  dist: number;
  speed: number;
  hop: number;
}
const steps = new THREE.DataTexture(
  new Uint8Array([120, 190, 255]),
  3,
  1,
  THREE.RedFormat,
);
steps.needsUpdate = true;
const toon = (color: string) =>
  new THREE.MeshToonMaterial({ color, gradientMap: steps });
const DARK = toon('#4a1fa0');
const MID = toon('#8b55f0');
const FACE = toon('#dcc6ff');
const INK = new THREE.MeshBasicMaterial({ color: '#150c2a' });
const WHITE = new THREE.MeshBasicMaterial({ color: '#fff' });
const CONE = new THREE.ConeGeometry(0.105, 0.36, 5);
const UP = new THREE.Vector3(0, 1, 0);

function spikes(whole: boolean) {
  const dark: THREE.Matrix4[] = [];
  const mid: THREE.Matrix4[] = [];
  const count = 130;
  for (let i = 0; i < count; i++) {
    const y = 1 - (2 * (i + 0.5)) / count;
    const r = Math.sqrt(1 - y * y);
    const a = i * 2.39996;
    const at = new THREE.Vector3(Math.cos(a) * r, y, Math.sin(a) * r);
    // De pie, la cara y la barriga van sin púas.
    if (!whole && (at.x >= 0.32 || at.y <= -0.5)) continue;
    const aim = at.clone();
    if (!whole) aim.x -= 0.35;
    (i % 3 ? dark : mid).push(
      new THREE.Matrix4().compose(
        at.multiplyScalar(0.4),
        new THREE.Quaternion().setFromUnitVectors(UP, aim.normalize()),
        new THREE.Vector3(1, 1, 1),
      ),
    );
  }
  return [dark, mid] as const;
}
function Tuft({
  at,
  material,
}: {
  at: THREE.Matrix4[];
  material: THREE.Material;
}) {
  const ref = useRef<THREE.InstancedMesh>(null);
  useLayoutEffect(() => {
    at.forEach((m, i) => ref.current?.setMatrixAt(i, m));
  }, [at]);
  return (
    <instancedMesh
      ref={ref}
      args={[CONE, material, at.length]}
      frustumCulled={false}
      dispose={null}
    />
  );
}
const FEET = [
  [0.24, 0.17],
  [-0.12, 0.17],
  [-0.12, -0.17],
  [0.24, -0.17],
] as const;
const { damp } = THREE.MathUtils;

/** La mascota de Kodetto en volumen: corre, se enrolla y rebota. */
export function Hedgehog({ pose }: { pose: RefObject<Pose> }) {
  const root = useRef<THREE.Group>(null);
  const turn = useRef<THREE.Group>(null);
  const body = useRef<THREE.Group>(null);
  const ball = useRef<THREE.Group>(null);
  const feet = useRef<THREE.Group>(null);
  const curl = useRef(0);
  const [back, all] = useMemo(() => [spikes(false), spikes(true)], []);
  useFrame(({ clock }, dt) => {
    const p = pose.current;
    const t = clock.elapsedTime;
    const k = (curl.current = damp(curl.current, p.roll, 9, dt));
    const run = Math.min(1, Math.abs(p.speed) * 0.5);
    root.current!.position.copy(p.pos);
    root.current!.position.y +=
      -0.12 +
      p.hop +
      Math.abs(Math.sin(t * 14)) * 0.07 * run * (1 - k) +
      Math.sin(t * 2.2) * 0.012;
    turn.current!.rotation.y = damp(
      turn.current!.rotation.y,
      p.dir < 0 ? Math.PI : 0,
      10,
      dt,
    );
    body.current!.scale.setScalar(Math.max(0.001, 1 - k));
    ball.current!.scale.setScalar(Math.max(0.001, k));
    ball.current!.rotation.z = -p.dist / 0.5;
    feet.current!.children.forEach((foot, i) => {
      foot.position.x =
        FEET[i]![0] + Math.sin(t * 16 + i * Math.PI) * 0.09 * run;
    });
  });
  return (
    <group ref={root} scale={0.92}>
      <group ref={turn}>
        <group ref={body} rotation-y={-0.35}>
          <mesh material={DARK}>
            <sphereGeometry args={[0.44, 24, 18]} />
          </mesh>
          <Tuft at={back[0]} material={DARK} />
          <Tuft at={back[1]} material={MID} />
          <mesh
            position={[0.24, -0.06, 0]}
            scale={[0.85, 0.82, 0.95]}
            material={FACE}
          >
            <sphereGeometry args={[0.4, 24, 18]} />
          </mesh>
          <mesh position={[0.6, -0.1, 0]} rotation-z={-1.57} material={FACE}>
            <coneGeometry args={[0.14, 0.24, 16]} />
          </mesh>
          <mesh position={[0.72, -0.09, 0]} material={INK}>
            <sphereGeometry args={[0.065, 12, 10]} />
          </mesh>
          {[-1, 1].map((z) => (
            <group key={z}>
              <mesh
                position={[0.49, 0.06, z * 0.2]}
                scale={[0.5, 1.25, 0.8]}
                material={INK}
              >
                <sphereGeometry args={[0.085, 14, 12]} />
              </mesh>
              <mesh position={[0.53, 0.1, z * 0.215]} material={WHITE}>
                <sphereGeometry args={[0.024, 8, 8]} />
              </mesh>
              <mesh position={[0.1, 0.24, z * 0.32]} material={FACE}>
                <sphereGeometry args={[0.1, 12, 10]} />
              </mesh>
            </group>
          ))}
          <group ref={feet}>
            {FEET.map(([x, z]) => (
              <mesh key={`${x}${z}`} position={[x, -0.42, z]} material={FACE}>
                <capsuleGeometry args={[0.075, 0.07, 4, 10]} />
              </mesh>
            ))}
          </group>
        </group>
      </group>
      <group ref={ball}>
        <mesh material={DARK}>
          <sphereGeometry args={[0.42, 20, 16]} />
        </mesh>
        <Tuft at={all[0]} material={DARK} />
        <Tuft at={all[1]} material={MID} />
      </group>
    </group>
  );
}
