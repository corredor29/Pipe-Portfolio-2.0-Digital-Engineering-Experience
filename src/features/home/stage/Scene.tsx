import { useEffect, useMemo, useRef, type Ref, type RefObject } from 'react';
import { Canvas, useFrame, useLoader, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { LAYERS } from './layers.data';
import { RATIO } from './painters';
import hogUrl from '@/assets/images/shoulder-hog.webp';
import cleanUrl from '@/assets/images/pipe-clean.webp';
import { jumpAt } from './jump';
import { MOOD, STEPS, layerBox, stageAt, hero, type Stage } from './timeline';
import type { DemoRun } from './Demo';

const ss = (a: number, b: number, x: number) => {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
};
const mix = (a: number, b: number, t: number) => a + (b - a) * t;
const DEPTH = 0.1;
const LINK = new THREE.Vector3();
const BACK = new THREE.Vector3(0, 0, -1);
const PERSON_RATIO = 1820 / 1945;
// Centro de la cabeza dentro de la ilustración, respecto a su centro.
const HEAD_X = 0.087;

// Posición de cada capa alrededor de Felipe en la portada: x, y, z, giro, alto.
type Chip = readonly [number, number, number, number, number];
const CHIPS: Record<'wide' | 'tall', readonly Chip[]> = {
  wide: [
    [1.15, 1.85, 0.05, 0.35, 1.05],
    [3.8, 0.1, 0.8, -0.4, 0.85],
    [3.5, -1.85, 1.2, -0.35, 1.0],
    [0.95, -2.1, 1.3, 0.4, 0.95],
  ],
  tall: [
    [-1.0, 0.12, 0, 0.35, 0.5],
    [1.02, -0.15, 0.3, -0.4, 0.46],
    [0.95, -1.1, 0.7, -0.35, 0.52],
    [-0.85, -1.0, 0.8, 0.4, 0.5],
  ],
};
// Puntos por donde salen los tubos de una capa a la siguiente.
const PORTS: readonly (readonly [number, number])[] = [
  [0.3, 0.42],
  [0.7, 0.3],
  [0.7, -0.34],
];

function rounded(w: number, h: number, r: number) {
  const s = new THREE.Shape();
  const x = -w / 2;
  const y = -h / 2;
  s.moveTo(x + r, y);
  s.lineTo(x + w - r, y).quadraticCurveTo(x + w, y, x + w, y + r);
  s.lineTo(x + w, y + h - r).quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  s.lineTo(x + r, y + h).quadraticCurveTo(x, y + h, x, y + h - r);
  s.lineTo(x, y + r).quadraticCurveTo(x, y, x + r, y);
  return s;
}

function useSlab(w: number, h: number, r = 0.04) {
  const geo = useMemo(() => {
    const shape = rounded(w, h, r);
    const face = new THREE.ShapeGeometry(shape, 8);
    const p = face.getAttribute('position');
    const uv = face.getAttribute('uv');
    for (let i = 0; i < p.count; i++)
      uv.setXY(i, p.getX(i) / w + 0.5, p.getY(i) / h + 0.5);
    const body = new THREE.ExtrudeGeometry(shape, {
      depth: DEPTH,
      bevelEnabled: true,
      bevelSize: 0.008,
      bevelThickness: 0.008,
      bevelSegments: 2,
      curveSegments: 8,
    });
    body.translate(0, 0, -DEPTH - 0.01);
    return { face, body };
  }, [w, h, r]);
  useEffect(
    () => () => {
      geo.face.dispose();
      geo.body.dispose();
    },
    [geo],
  );
  return geo;
}

// Tubería de tramos rectos con codos redondeados.
function pipeGeometry(
  points: readonly (readonly [number, number, number])[],
  radius: number,
  bend = 0.45,
) {
  const v = points.map((p) => new THREE.Vector3(...p));
  const path = new THREE.CurvePath<THREE.Vector3>();
  let from = v[0]!;
  for (let i = 1; i < v.length - 1; i++) {
    const inDir = v[i]!.clone()
      .sub(v[i - 1]!)
      .normalize();
    const outDir = v[i + 1]!.clone().sub(v[i]!).normalize();
    const a = v[i]!.clone().addScaledVector(inDir, -bend);
    const b = v[i]!.clone().addScaledVector(outDir, bend);
    path.add(new THREE.LineCurve3(from, a));
    path.add(new THREE.QuadraticBezierCurve3(a, v[i]!.clone(), b));
    from = b;
  }
  path.add(new THREE.LineCurve3(from, v[v.length - 1]!));
  return {
    path,
    geometry: new THREE.TubeGeometry(
      path,
      points.length * 26,
      radius,
      12,
      false,
    ),
  };
}

// Las tuberías se trazan en coordenadas de pantalla y esquivan la zona del texto:
// la mitad izquierda en escritorio, la mitad inferior en vertical.
function useNetwork(tall: boolean) {
  const net = useMemo(() => {
    let seed = 41;
    const rnd = () => {
      seed = (seed * 16807) % 2147483647;
      return seed / 2147483647;
    };
    return Array.from({ length: tall ? 3 : 5 }, (_, i) => {
      const length = tall ? 3 : 5;
      const z = -2.4 - rnd() * 4;
      const deep = (12 - z) / 12;
      const up = tall || i % 2 === 0;
      const lane = i / (length - 1);
      let x = tall ? mix(-1.3, 1.3, lane) : mix(0.4, 4.6, lane);
      let y = up ? 4 : -4;
      const pts: [number, number][] = [[x, y]];
      const low = tall ? 0.95 : -2.3;
      for (let j = 0; j < 3; j++) {
        y = mix(low, tall ? 2.9 : 2.3, rnd());
        pts.push([x, y]);
        x +=
          (x > (tall ? 0 : 2.6) && j < 2 ? -1 : 1) *
          (tall ? 0.6 + rnd() * 0.7 : 1.1 + rnd() * 1.3);
        x = Math.max(tall ? -1.35 : -0.35, x);
        pts.push([x, y]);
      }
      pts.push([tall ? 4 : 8, y]);
      const clean = pts.filter(
        (p, k) =>
          k === 0 ||
          Math.hypot(p[0] - pts[k - 1]![0], p[1] - pts[k - 1]![1]) > 0.05,
      );
      const radius = (0.07 + rnd() * 0.08) * (tall ? 0.6 : 1);
      const pipe = pipeGeometry(
        clean.map((p) => [p[0] * deep, p[1] * deep, z] as const),
        radius,
        tall ? 0.16 : 0.3,
      );
      return {
        ...pipe,
        radius,
        deep,
        total: pipe.geometry.index?.count ?? 0,
        offset: rnd(),
      };
    });
  }, [tall]);
  useEffect(() => () => net.forEach((n) => n.geometry.dispose()), [net]);
  return net;
}
function useTexture(src: HTMLCanvasElement | HTMLImageElement) {
  const gl = useThree((s) => s.gl);
  const texture = useMemo(() => {
    const t =
      src instanceof HTMLCanvasElement
        ? new THREE.CanvasTexture(src)
        : new THREE.Texture(src);
    t.colorSpace = THREE.SRGBColorSpace;
    t.anisotropy = Math.min(8, gl.capabilities.getMaxAnisotropy());
    t.needsUpdate = true;
    return t;
  }, [src, gl]);
  useEffect(() => () => texture.dispose(), [texture]);
  return texture;
}

// Sitio del erizo dentro del retrato, en fracciones de su alto.
const HOG = {
  x: (622 / 1820 - 0.5) * (1820 / 1945),
  y: 0.5 - 655.5 / 1945,
  w: 524 / 1945,
  h: 525 / 1945,
};

/** Tubo plano en el que cae el erizo. */
function pipeArt() {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 320;
  const g = c.getContext('2d')!;
  g.lineWidth = 8;
  g.strokeStyle = '#12091f';
  const block = (x: number, y: number, w: number, h: number) => {
    g.fillStyle = '#5b31c8';
    g.fillRect(x, y, w, h);
    g.fillStyle = '#8a5cf0';
    g.fillRect(x + w * 0.12, y, w * 0.14, h);
    g.strokeRect(x, y, w, h);
  };
  block(28, 60, 200, 280);
  block(4, 4, 248, 60);
  return c;
}

function useSharp(urls: string[]) {
  const loaded = useLoader(THREE.TextureLoader, urls);
  for (const t of loaded) t.colorSpace = THREE.SRGBColorSpace;
  return loaded;
}

function Reflections() {
  const { gl, scene } = useThree();
  useEffect(() => {
    const pm = new THREE.PMREMGenerator(gl);
    const rt = pm.fromScene(new RoomEnvironment(), 0.04);
    scene.environment = rt.texture;
    return () => {
      scene.environment = null;
      rt.dispose();
      pm.dispose();
    };
  }, [gl, scene]);
  return null;
}

interface LayerProps {
  tint: string;
  source: HTMLCanvasElement;
  slab: { face: THREE.BufferGeometry; body: THREE.BufferGeometry };
  tube: THREE.BufferGeometry;
  joint: THREE.BufferGeometry;
  innerRef: Ref<THREE.Group>;
  onPick: () => void;
  last: boolean;
}
function Layer({
  tint,
  source,
  slab,
  tube,
  joint,
  innerRef,
  onPick,
  last,
}: LayerProps) {
  const map = useTexture(source);
  return (
    <group
      ref={innerRef}
      onClick={(e) => {
        e.stopPropagation();
        onPick();
      }}
      onPointerOver={() => {
        document.body.style.cursor = 'pointer';
      }}
      onPointerOut={() => {
        document.body.style.cursor = '';
      }}
    >
      <mesh geometry={slab.body}>
        <meshStandardMaterial
          color={tint}
          roughness={0.28}
          metalness={0.15}
          transparent
        />
      </mesh>
      <mesh geometry={slab.face} position-z={0.004}>
        <meshBasicMaterial map={map} transparent />
      </mesh>
      <group>
        {!last &&
          PORTS.map(([x, y]) => (
            <group key={`${x}${y}`} position={[x, y, -DEPTH]}>
              <mesh geometry={tube} position-z={-0.5}>
                <meshStandardMaterial
                  color={tint}
                  roughness={0.22}
                  metalness={0.35}
                />
              </mesh>
              <mesh geometry={joint}>
                <meshStandardMaterial
                  color="#eff2f5"
                  roughness={0.3}
                  metalness={0.5}
                />
              </mesh>
            </group>
          ))}
      </group>
    </group>
  );
}

export interface SceneProps {
  /** Alturas de pantalla desplazadas. */
  scroll: RefObject<number>;
  demo: RefObject<DemoRun | null>;
  person: HTMLImageElement;
  screens: readonly HTMLCanvasElement[];
  onPick(layer: number): void;
  /** El primer fotograma ya está en pantalla. */
  onReady(): void;
  /** El navegador retiró el contexto gráfico. */
  onLost(): void;
}
type Flat = THREE.Mesh<THREE.BufferGeometry, THREE.MeshBasicMaterial>;
function World({
  scroll,
  demo,
  person,
  screens,
  onPick,
  onReady,
  onLost,
}: SceneProps) {
  const root = useRef<THREE.Group>(null);
  const guy = useRef<THREE.Group>(null);
  const face = useRef<Flat>(null);
  const layers = useRef<THREE.Group[]>([]);
  const pulse = useRef<Flat>(null);
  const drops = useRef<THREE.Mesh[]>([]);
  const pointer = useRef<[number, number]>([0, 0]);
  const frames = useRef(0);
  const canvas = useThree((s) => s.gl.domElement);
  const sim = useRef({ s: scroll.current, px: 0, py: 0, t: 0 });
  const invalidate = useThree((s) => s.invalidate);
  const wide = useSlab(RATIO, 1);
  const personTex = useTexture(person);
  const [hogTex, cleanTex] = useSharp([hogUrl, cleanUrl]);
  const pipeCanvas = useMemo(pipeArt, []);
  const pipeTex = useTexture(pipeCanvas);
  const hog = useRef<Flat>(null);
  const mouth = useRef<Flat>(null);
  const portrait = useThree(
    (s) => layerBox(s.size.width, s.size.height).stacked,
  );
  const net = useNetwork(portrait);
  const tube = useMemo(
    () => new THREE.CylinderGeometry(0.022, 0.022, 1, 14).rotateX(Math.PI / 2),
    [],
  );
  const joint = useMemo(
    () =>
      new THREE.CylinderGeometry(0.042, 0.042, 0.05, 18).rotateX(Math.PI / 2),
    [],
  );
  const netMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: '#7c5cf0',
        roughness: 0.5,
        metalness: 0.1,
        envMapIntensity: 0.55,
      }),
    [],
  );
  const mood = useMemo(
    () =>
      Object.fromEntries(
        Object.entries(MOOD).map(([k, v]) => [k, new THREE.Color(v[1])]),
      ) as Record<Stage, THREE.Color>,
    [],
  );

  useEffect(() => {
    const wake = () => {
      if (scroll.current < STEPS.end + 0.5) invalidate();
    };
    const move = (e: PointerEvent) => {
      if (e.pointerType === 'mouse')
        pointer.current = [
          (e.clientX / innerWidth) * 2 - 1,
          (e.clientY / innerHeight) * 2 - 1,
        ];
    };
    addEventListener('scroll', wake, { passive: true });
    addEventListener('visibilitychange', wake);
    addEventListener('pointermove', move, { passive: true });
    return () => {
      removeEventListener('scroll', wake);
      removeEventListener('visibilitychange', wake);
      removeEventListener('pointermove', move);
    };
  }, [invalidate, scroll]);

  useEffect(() => {
    canvas.addEventListener('webglcontextlost', onLost);
    return () => canvas.removeEventListener('webglcontextlost', onLost);
  }, [canvas, onLost]);

  useFrame((state, raw) => {
    const guyNow = guy.current;
    const rootNow = root.current;
    const pulseNow = pulse.current;
    if (!guyNow || !rootNow || !pulseNow) return;
    // Al empezar el segundo fotograma, el primero ya se pintó.
    if (++frames.current === 2) onReady();
    const dt = Math.min(raw, 0.05);
    const m = sim.current;
    const k = 1 - Math.exp(-dt * 8);
    m.s += (scroll.current - m.s) * k;
    m.px += (pointer.current[0] - m.px) * k * 0.5;
    m.py += (pointer.current[1] - m.py) * k * 0.5;
    m.t += dt;
    const { s, px, py } = m;
    const { width: vw, height: vh } = state.viewport;
    const tall = vw / vh < 1;

    const box = layerBox(state.size.width, state.size.height);
    const { stacked } = box;
    const unit = vh / state.size.height;

    const go = ss(0.25, 1.35, s);
    const open = ss(1.9, 2.5, s);
    const read = ss(3.45, 3.9, s);
    const close = ss(7.3, 7.75, s);
    const fill = ss(7.55, 8.2, s);
    const active =
      (ss(4.5, 4.8, s) + ss(5.5, 5.8, s) + ss(6.5, 6.8, s)) * (1 - close);
    const spread = open * (1 - close);
    const oblique = spread * (1 - read);
    const k0 = tall ? Math.min(1, vw / 2.97) : Math.min(1.15, vw / 10.29);

    // Felipe: al avanzar, la cámara le pasa por un lado.
    const gone = ss(0.2, 1.05, s);
    const ph = tall
      ? Math.min(vh * 0.52, vw * 1.16)
      : Math.min(vh * 0.86, vw * 0.54);
    const floor = tall ? -vh * 0.26 : -vh * 0.5 - 0.04;
    const spot = (hero.gap - 0.5) * vw - HEAD_X * ph * PERSON_RATIO;
    const g = guyNow;
    g.visible = gone < 0.99;
    g.scale.setScalar(ph);
    g.position.set(
      mix(spot, tall ? vw * 0.75 : vw * 0.42, gone) + px * 0.1,
      floor + ph / 2 - gone * 0.5,
      gone * 7.6,
    );
    g.rotation.y = px * 0.09 + gone * -0.35;
    const seen = 1 - ss(0.72, 0.99, gone);
    if (face.current) face.current.material.opacity = seen;

    // El erizo salta del hombro al tubo.
    const j = jumpAt(s);
    const hogNow = hog.current;
    const mouthNow = mouth.current;
    if (face.current && hogNow && mouthNow) {
      // En reposo se ve el retrato original; al saltar, el que no tiene erizo.
      face.current.material.map = j.t > 0 ? cleanTex! : personTex;
      const fromX = spot + px * 0.1 + HOG.x * ph;
      const fromY = floor + ph / 2 + HOG.y * ph;
      const width = HOG.w * ph * 1.1;
      const height = vh * 0.24;
      const toX = Math.max(-vw / 2 + width * 0.7, fromX - vw * 0.12);
      const top = -vh / 2 + height;
      mouthNow.visible = j.pipe > 0.01;
      mouthNow.scale.set(width, height, 1);
      mouthNow.position.set(toX, -vh / 2 - height / 2 + height * j.pipe, 0);
      hogNow.visible = j.t > 0 && !j.gone;
      hogNow.scale.setScalar(ph * (1 - 0.2 * j.t));
      hogNow.position.set(
        mix(fromX, toX, j.t),
        mix(fromY, top - HOG.h * ph * 0.4, j.t * j.t) + j.lift * vh * 0.22,
        0,
      );
      hogNow.rotation.z = j.spin;
    }

    // Sistema de capas.
    const wideH = stacked
      ? box.height * unit
      : Math.min(vw * 0.52, vh * 0.98) / RATIO;
    const middle = stacked ? vh / 2 - (box.top + box.height / 2) * unit : 0;
    const cover = Math.max(vw / RATIO, vh) * 1.03;
    const h = mix(wideH, cover, fill) * (1 - oblique * (stacked ? 0.47 : 0.34));
    const r = rootNow;
    const calm = (1 - fill) * go;
    r.position.set(
      mix(mix(0, stacked ? 0 : vw * 0.185, go), 0, fill) - oblique * h * 0.36,
      mix(mix(0, middle, go), 0, fill) - oblique * h * 0.3,
      0,
    );
    r.rotation.set(
      (0.08 + oblique * 0.12 + py * 0.07) * calm,
      (-0.12 - oblique * 0.3 + px * 0.13) * calm,
      0,
    );
    // Separadas, las capas suben en escalera: se lee el título de todas.
    const stepX = spread * mix(0.24, 0.05, read);
    const stepY = spread * mix(0.27, 0.1, read);

    // La demo recorre las capas: q es la capa por la que va la petición.
    const d0 = demo.current;
    const q = d0
      ? Math.min(d0.stop, (performance.now() - d0.start) / d0.step)
      : -9;
    const chips = tall ? CHIPS.tall : CHIPS.wide;

    layers.current.forEach((l, i) => {
      const d = i - active;
      const passed = Math.max(0, -d);
      const ahead = Math.max(0, d);
      const gap = mix(0.13, mix(0.5, 0.42, read), spread);
      const lit = d0 ? Math.max(0, 1 - Math.abs(q - i) * 1.3) : 0;
      const c = chips[i];
      if (!c) return;
      const arrive = ss(0.25 + i * 0.07, 1.15 + i * 0.07, s);
      const bob = Math.sin(m.t * 0.8 + i * 1.7) * 0.06 * (1 - arrive);
      l.visible = passed < 0.98;
      l.scale.setScalar(
        mix(c[4] * k0 * Math.max(0.001, ss(0.12, 0.5, s)), h, arrive) *
          (1 + lit * 0.05),
      );
      l.position.set(
        mix(c[0] * k0 - px * 0.12 * (c[2] + 2), ahead * stepX * h, arrive),
        mix(
          c[1] * k0 + bob + py * 0.07 * (c[2] + 2),
          (ahead * stepY + passed * 1.15) * h,
          arrive,
        ),
        mix(c[2], (-ahead * gap + passed * 0.5) * h, arrive),
      );
      l.rotation.set(
        (1 - arrive) * -0.08 - passed * 0.7,
        mix(c[3], 0, arrive) + Math.sin(arrive * Math.PI) * 0.9,
        passed * -0.06,
      );
      const alpha = 1 - ss(0.2, 0.95, passed);
      const [body, front, ports] = l.children as [
        THREE.Mesh<THREE.BufferGeometry, THREE.MeshStandardMaterial>,
        Flat,
        THREE.Group,
      ];
      for (const mat of [body.material, front.material]) {
        mat.opacity = alpha;
        mat.depthWrite = alpha > 0.98;
      }
      const dim = 1 - Math.min(0.4, ahead * 0.4) * read * (1 - close);
      front.material.color.setScalar(d0 ? mix(0.42, 1.35, lit) : dim);
      ports.visible = spread > 0.02 && passed < 0.02;
      if (ports.visible)
        ports.children.forEach((p) => {
          const pipe = p.children[0]!;
          LINK.set(stepX, stepY, DEPTH - gap);
          pipe.position.copy(LINK).multiplyScalar(0.5);
          pipe.scale.z = Math.max(0.001, LINK.length());
          pipe.quaternion.setFromUnitVectors(BACK, LINK.normalize());
        });
      l.renderOrder = -i;
    });

    // Gota de datos: siempre circula; durante la demo sigue la petición.
    const flow = d0 ? q : (m.t * 0.55) % 3;
    const lane = d0 ? 1 : Math.floor((m.t * 0.55) / 3) % PORTS.length;
    pulseNow.visible = oblique > 0.05;
    pulseNow.position.set(
      (PORTS[lane]![0] + flow * stepX) * h,
      (PORTS[lane]![1] + flow * stepY) * h,
      -flow * 0.5 * h * spread,
    );
    pulseNow.scale.setScalar(h * (d0 ? 0.075 : 0.05));
    pulseNow.material.color.set(
      d0?.bad && q >= d0.stop ? '#ff6b5e' : '#ffffff',
    );

    // Red de tuberías del fondo.
    const drawn = ss(0.6, 2.1, s);
    netMat.color.lerp(mood[stageAt(s)], 1 - Math.exp(-dt * 5));
    net.forEach((n, i) => {
      const drop = drops.current[i];
      if (!drop) return;
      const at = (m.t * 0.06 + n.offset + s * 0.07) % 1;
      // Se construyen con el scroll, tramo a tramo.
      n.geometry.setDrawRange(0, Math.floor((n.total / 72) * drawn) * 72);
      drop.visible = drawn > at && fill < 0.95;
      if (drop.visible) {
        drop.position.copy(n.path.getPointAt(at));
        drop.scale.setScalar(n.radius * 1.3);
        // Nunca encima del menú.
        drop.visible = drop.position.y / n.deep < 2.45;
      }
    });

    if (!document.hidden && scroll.current < STEPS.end) invalidate();
  });

  return (
    <>
      <Reflections />
      <directionalLight position={[4, 6, 8]} intensity={1.6} />
      {net.map((n, i) => (
        <group key={n.offset}>
          <mesh geometry={n.geometry} material={netMat} />
          <mesh
            ref={(el) => {
              if (el) drops.current[i] = el;
            }}
          >
            <sphereGeometry args={[1, 20, 14]} />
            <meshBasicMaterial color="#eff2f5" />
          </mesh>
        </group>
      ))}
      <group ref={root}>
        {LAYERS.map((l, i) => (
          <Layer
            key={l.id}
            tint={l.tint}
            source={screens[i]!}
            slab={wide}
            tube={tube}
            joint={joint}
            last={i === 3}
            onPick={() => onPick(i)}
            innerRef={(el) => {
              if (el) layers.current[i] = el;
            }}
          />
        ))}
        <mesh ref={pulse}>
          <sphereGeometry args={[1, 24, 16]} />
          <meshBasicMaterial />
        </mesh>
      </group>
      <group ref={guy}>
        <mesh ref={face} renderOrder={5}>
          <planeGeometry args={[PERSON_RATIO, 1]} />
          <meshBasicMaterial map={personTex} transparent alphaTest={0.02} />
        </mesh>
      </group>
      <mesh ref={hog} renderOrder={6} visible={false}>
        <planeGeometry args={[HOG.w, HOG.h]} />
        <meshBasicMaterial map={hogTex!} transparent depthTest={false} />
      </mesh>
      <mesh ref={mouth} renderOrder={7} visible={false}>
        <planeGeometry args={[1, 1]} />
        <meshBasicMaterial map={pipeTex} transparent depthTest={false} />
      </mesh>
    </>
  );
}

export default function Scene(props: SceneProps) {
  return (
    <Canvas
      flat
      frameloop="demand"
      dpr={[1, 1.6]}
      camera={{ fov: 30, position: [0, 0, 12], near: 0.1, far: 60 }}
    >
      <World {...props} />
    </Canvas>
  );
}
