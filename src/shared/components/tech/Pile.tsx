import { useEffect, useLayoutEffect, useRef, type PointerEvent } from 'react';
import { BallFace, ballStyle } from './Ball';
import { DT, createWorld } from './pile-physics';
import { TECH } from './tech.data';
export interface PileProps {
  lit: readonly string[];
  active: boolean;
  still: boolean;
  onPick(name: string | null, pointer?: string): void;
}
export function Pile({ lit, active, still, onPick }: PileProps) {
  const box = useRef<HTMLDivElement>(null);
  const world = useRef<ReturnType<typeof createWorld>>(null);
  const wake = useRef(() => {});
  const state = useRef({ active, still });
  useEffect(() => {
    state.current = { active, still };
    if (active) wake.current();
  }, [active, still]);

  // Antes de pintar: si no, las bolas se ven un instante amontonadas arriba.
  useLayoutEffect(() => {
    const w = (world.current = createWorld());
    const el = box.current;
    if (!el) return;
    const els = [...el.children] as HTMLElement[];
    let raf = 0;
    let last = 0;
    let calm = 0;
    let ready = false;
    const draw = () =>
      w.bodies.forEach((b, i) => {
        els[i]!.style.transform =
          `translate(${b.x - b.r}px, ${b.y - b.r}px) rotate(${b.a}rad)`;
      });
    const frame = (t: number) => {
      raf = 0;
      if (!state.current.active) return;
      const steps = Math.min(
        30,
        Math.max(1, Math.round((t - last) / (DT * 1000))),
      );
      last = t;
      let top = 0;
      for (let i = 0; i < steps; i++) top = w.step();
      draw();
      calm = top < 14 && !w.held ? calm + 1 : 0;
      if (calm < 30) raf = requestAnimationFrame(frame);
    };
    wake.current = () => {
      calm = 0;
      if (raf || state.current.still || !ready) return;
      last = performance.now();
      raf = requestAnimationFrame(frame);
    };
    const fit = () => {
      const { offsetWidth: W, offsetHeight: H } = el;
      if (!W || !H) return;
      w.resize(W, H, !ready || state.current.still);
      ready = true;
      w.bodies.forEach((b, i) => {
        const style = els[i]!.style;
        style.width = style.height = `${b.r * 2}px`;
        style.fontSize = `${b.r}px`;
      });
      if (state.current.still) for (let i = 0; i < 1500; i++) w.step();
      draw();
      wake.current();
    };
    const seen = new ResizeObserver(fit);
    fit();
    seen.observe(el);
    return () => {
      seen.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [still]);

  // Lo que se enciende da un salto.
  useEffect(() => {
    if (!active || still) return;
    TECH.forEach((b, i) => {
      const body = world.current?.bodies[i];
      if (body && lit.includes(b.name)) body.vy -= 520;
    });
    wake.current();
  }, [lit, active, still]);

  const at = (e: PointerEvent) => {
    const r = box.current!.getBoundingClientRect();
    return { x: e.clientX - r.left, y: e.clientY - r.top };
  };
  const grab = (e: PointerEvent, i: number) => {
    onPick(TECH[i]!.name, e.pointerType);
    if (still || (e.pointerType === 'mouse' && e.button)) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    world.current!.held = { body: world.current!.bodies[i]!, ...at(e) };
    wake.current();
  };
  const move = (e: PointerEvent) => {
    if (world.current?.held) Object.assign(world.current.held, at(e));
  };
  const drop = () => {
    if (world.current) world.current.held = null;
    wake.current();
  };

  return (
    <div
      className="pile"
      ref={box}
      aria-hidden="true"
      onPointerLeave={(e) =>
        e.pointerType === 'mouse' && !world.current?.held && onPick(null)
      }
    >
      {TECH.map((b, i) => {
        const on = lit.includes(b.name) || (i < 2 && lit.length > 0);
        return (
          <span
            key={b.name}
            className={on ? 'ball on' : 'ball'}
            title={b.name}
            data-name={b.name}
            style={ballStyle(b)}
            onPointerEnter={(e) =>
              e.pointerType === 'mouse' &&
              !world.current?.held &&
              onPick(b.name, 'mouse')
            }
            onPointerDown={(e) => grab(e, i)}
            onPointerMove={move}
            onPointerUp={drop}
            onPointerCancel={drop}
            onLostPointerCapture={drop}
          >
            <BallFace tech={b} />
          </span>
        );
      })}
    </div>
  );
}
