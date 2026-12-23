import { useEffect, useLayoutEffect, useRef, type CSSProperties } from 'react';
import { useTranslation } from 'react-i18next';
import { LETTER_CODE } from './letters.data';
import { hero } from './timeline';

// Código real que aparece dentro de las letras al pasar el cursor.
function codeTile(): string {
  const text = LETTER_CODE.join('  ');
  const rows = text.match(/.{1,70}/g) ?? [];
  const w = 520;
  const step = 17;
  const c = document.createElement('canvas');
  c.width = w * 2;
  c.height = rows.length * step * 2;
  const g = c.getContext('2d');
  if (!g) return 'none';
  g.scale(2, 2);
  g.fillStyle = '#1b3550';
  g.fillRect(0, 0, w, rows.length * step);
  g.font = '600 12.5px "Cascadia Code", Consolas, monospace';
  g.textBaseline = 'middle';
  g.fillStyle = '#bcdffe';
  rows.forEach((l, i) => g.fillText(l, 8, (i + 0.5) * step));
  return `url(${c.toDataURL()})`;
}

export function HeroTitle() {
  const { t } = useTranslation('stage');
  const title = useRef<HTMLHeadingElement>(null);
  const words = useRef<HTMLSpanElement[]>([]);

  // La cabeza va en el hueco entre las dos palabras (o a la derecha de CODE si van apiladas).
  useLayoutEffect(() => {
    const measure = () => {
      const [first, second] = words.current;
      if (!first?.offsetParent || !second) return;
      // offset* ignora las transformaciones: sirve también a mitad de una transición.
      const box = (w: HTMLSpanElement) => {
        const left =
          ((w.offsetParent as HTMLElement | null)?.offsetLeft ?? 0) +
          w.offsetLeft;
        return {
          left,
          right: left + w.offsetWidth,
          top: w.offsetTop,
          height: w.offsetHeight,
        };
      };
      const a = box(first);
      const b = box(second);
      const stacked = b.top > a.top + a.height / 2;
      // Sin innerWidth: en el teléfono crece si algo se sale de la pantalla.
      const width = document.documentElement.clientWidth;
      const x = stacked ? (b.right + width) / 2 : (a.right + b.left) / 2;
      hero.gap = x / width;
      document.documentElement.style.setProperty('--gap', `${x}px`);
    };
    measure();
    void document.fonts?.load('100px "League Gothic"').then(measure);
    const ro = new ResizeObserver(measure);
    words.current.forEach((w) => ro.observe(w));
    addEventListener('resize', measure);
    return () => {
      ro.disconnect();
      removeEventListener('resize', measure);
    };
  }, []);

  useEffect(() => {
    let painted = false;
    const move = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      if (!painted) {
        painted = true;
        title.current?.style.setProperty('--tile', codeTile());
      }
      const root = document.documentElement.style;
      root.setProperty('--px', String((e.clientX / innerWidth) * 2 - 1));
      root.setProperty('--py', String((e.clientY / innerHeight) * 2 - 1));
      words.current.forEach((el) => {
        const r = el.getBoundingClientRect();
        el.style.setProperty('--mx', `${e.clientX - r.left}px`);
        el.style.setProperty('--my', `${e.clientY - r.top}px`);
      });
    };
    addEventListener('pointermove', move, { passive: true });
    return () => removeEventListener('pointermove', move);
  }, []);

  return (
    <h1 className="poster" ref={title} tabIndex={-1} aria-label={t('title')}>
      {['BEYOND', 'CODE'].map((w, i) => (
        <span
          key={w}
          className="word"
          data-text={w}
          aria-hidden="true"
          ref={(el) => {
            if (el) words.current[i] = el;
          }}
        >
          {[...w].map((c, j) => (
            <span
              key={j}
              className="letter"
              style={{ '--i': i * 6 + j } as CSSProperties}
            >
              {c}
            </span>
          ))}
        </span>
      ))}
    </h1>
  );
}
