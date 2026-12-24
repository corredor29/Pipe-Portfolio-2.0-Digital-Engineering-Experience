import type { CSSProperties, ReactNode } from 'react';
import kodettoUrl from '@/assets/projects/shots/kodetto-capa.webp';

// Dibujos con el mismo trazo de la ilustración: tinta gruesa, color plano y borde de pegatina.
const INK = '#0b0d10';
const ICE = '#dcebf8';
const BLUE = '#3b6a94';
const VIOLET = '#8b5cf6';
const SKIN = '#f6b98a';

interface BubbleProps {
  d: string;
  fill: string;
  children: string;
  x: string;
  y: string;
  size: string;
  color?: string;
  className: string;
}
const Bubble = ({
  d,
  fill,
  children,
  x,
  y,
  size,
  color = INK,
  className,
}: BubbleProps) => (
  <g className={className}>
    <path d={d} fill={fill} />
    <text
      x={x}
      y={y}
      fontSize={size}
      fill={color}
      stroke="none"
      textAnchor="middle"
    >
      {children}
    </text>
  </g>
);

export type Art =
  | 'sistema'
  | 'kodetto'
  | 'idiomas'
  | 'inventario'
  | 'ciudad'
  | 'pingpong'
  | 'taller'
  | 'diente'
  | 'tareas'
  | 'pagina'
  | 'bot'
  | 'camion'
  | 'sobre';
const ART: Record<Art, ReactNode> = {
  // Backend y pantalla: el servidor alimenta la interfaz por una tubería.
  sistema: (
    <>
      <path
        d="M62,150 V172 H140 V150"
        fill="none"
        stroke={VIOLET}
        strokeWidth="11"
      />
      <circle
        className="t-drip"
        cx="62"
        cy="172"
        r="6"
        fill={ICE}
        strokeWidth="0"
      />
      <g className="t-hum">
        {[62, 92, 122].map((y, i) => (
          <g key={y}>
            <rect
              x="18"
              y={y}
              width="74"
              height="28"
              rx="5"
              fill={i === 1 ? '#2f5678' : BLUE}
            />
            <circle
              className="t-blink"
              style={{ '--d': `${i * 0.35}s` } as CSSProperties}
              cx="33"
              cy={y + 14}
              r="4"
              fill="#7df0c2"
              strokeWidth="0"
            />
            <path d={`M50,${y + 14} H80`} strokeWidth="4" />
          </g>
        ))}
      </g>
      <rect x="106" y="30" width="78" height="120" rx="12" fill={ICE} />
      <rect x="117" y="44" width="56" height="34" rx="4" fill={VIOLET} />
      <path d="M118,92 H172 M118,106 H156" strokeWidth="5" />
      <rect
        className="t-press"
        x="117"
        y="118"
        width="56"
        height="18"
        rx="9"
        fill={INK}
      />
    </>
  ),
  kodetto: (
    <>
      <rect x="22" y="38" width="156" height="104" rx="9" fill="#1c1630" />
      <image
        href={kodettoUrl}
        x="30"
        y="46"
        width="140"
        height="88"
        preserveAspectRatio="xMidYMin slice"
      />
      <rect x="30" y="46" width="140" height="88" fill="none" strokeWidth="3" />
      <path d="M8,142 H192 L182,162 H18 Z" fill={ICE} />
      <path d="M82,149 H118" strokeWidth="5" />
      <path
        className="t-cursor"
        d="M112,92 L112,122 L120,115 L126,128 L133,125 L127,112 L138,111 Z"
        fill="#fff"
        strokeWidth="4"
      />
    </>
  ),
  idiomas: (
    <>
      <Bubble
        className="t-say"
        fill={ICE}
        x="66"
        y="70"
        size="33"
        d="M18,30 H114 Q124,30 124,40 V76 Q124,86 114,86 H58 L38,106 V86 H18 Q8,86 8,76 V40 Q8,30 18,30 Z"
      >
        ¡Hola!
      </Bubble>
      <Bubble
        className="t-say two"
        fill={BLUE}
        color="#fff"
        x="146"
        y="106"
        size="33"
        d="M112,68 H180 Q190,68 190,78 V110 Q190,120 180,120 H172 V138 L152,120 H112 Q102,120 102,110 V78 Q102,68 112,68 Z"
      >
        Hi!
      </Bubble>
      <Bubble
        className="t-say three"
        fill={VIOLET}
        color="#fff"
        x="82"
        y="162"
        size="28"
        d="M26,128 H138 Q148,128 148,138 V164 Q148,174 138,174 H62 L46,190 V174 H26 Q16,174 16,164 V138 Q16,128 26,128 Z"
      >
        SELECT
      </Bubble>
    </>
  ),
  inventario: (
    <>
      <path d="M100,52 V30" strokeWidth="7" />
      <circle className="t-blink" cx="100" cy="24" r="9" fill={VIOLET} />
      <path d="M26,74 L58,50 H142 L174,74 Z" fill="#c98d55" />
      <rect x="26" y="74" width="148" height="104" rx="6" fill="#e2a96c" />
      <path d="M88,74 H112 V92 H88 Z" fill={ICE} />
      <rect x="48" y="102" width="104" height="50" rx="14" fill={INK} />
      <g className="t-eyes" fill="#7df0c2" strokeWidth="0">
        <rect x="68" y="116" width="14" height="20" rx="7" />
        <rect x="118" y="116" width="14" height="20" rx="7" />
      </g>
      <path d="M120,166 H158 M134,160 V172" strokeWidth="4" />
    </>
  ),
  ciudad: (
    <>
      <circle className="t-sun" cx="136" cy="56" r="28" fill="#ffc857" />
      <path d="M6,166 L62,72 L96,124 L126,86 L194,166 Z" fill="#2f7a5b" />
      <path
        d="M62,72 L80,100 L66,108 L54,96 L44,102 Z"
        fill="#8fd6a8"
        strokeWidth="4"
      />
      <path d="M8,166 H192 V178 H8 Z" fill="#8fd6a8" />
      <rect x="22" y="136" width="26" height="32" fill={ICE} />
      <path d="M17,137 L35,120 L53,137 Z" fill="#d9704b" />
      <rect x="148" y="142" width="24" height="26" fill={ICE} />
      <path d="M143,143 L160,127 L177,143 Z" fill="#d9704b" />
      <g className="t-pin">
        <path
          d="M100,162 C78,132 72,122 72,108 A28,28 0 0 1 128,108 C128,122 122,132 100,162 Z"
          fill={VIOLET}
        />
        <circle cx="100" cy="108" r="10" fill="#fff" />
      </g>
    </>
  ),
  pingpong: (
    <>
      <g className="t-swing">
        <path
          d="M112,130 L142,172 Q150,184 160,176 Q169,168 161,157 L132,116 Z"
          fill={SKIN}
        />
        <ellipse
          cx="86"
          cy="86"
          rx="54"
          ry="60"
          transform="rotate(-36 86 86)"
          fill={BLUE}
        />
        <path
          d="M104,140 Q132,134 142,110 L128,124 Q118,134 104,140 Z"
          fill={SKIN}
          strokeWidth="4"
        />
        <path
          d="M52,70 Q60,50 80,46"
          stroke={ICE}
          strokeWidth="6"
          fill="none"
        />
      </g>
      <circle className="t-ball" cx="152" cy="52" r="14" fill="#fff" />
    </>
  ),
  taller: (
    <>
      <path
        d="M20,118 L36,82 Q40,72 52,72 H122 Q132,72 138,80 L160,108 L180,114 Q190,117 190,128 V146 H12 V128 Q12,120 20,118 Z"
        fill={BLUE}
      />
      <path
        d="M48,84 H86 V108 H38 Z M98,84 H122 L142,108 H98 Z"
        fill={ICE}
        strokeWidth="4"
      />
      {[54, 148].map((x) => (
        <g className="t-wheel" key={x}>
          <circle cx={x} cy="148" r="21" fill="#2a3440" />
          <circle cx={x} cy="148" r="8" fill={ICE} />
          <path d={`M${x},130 V136`} stroke={ICE} strokeWidth="4" />
        </g>
      ))}
      <path
        className="t-swing"
        d="M92,58 L128,22 Q124,6 140,2 L134,16 L144,24 L156,16 Q156,32 140,34 L104,70 Q96,76 90,70 Q86,64 92,58 Z"
        fill={VIOLET}
      />
    </>
  ),
  diente: (
    <>
      <path
        className="t-hum"
        d="M100,46 Q128,22 154,40 Q180,62 162,104 Q154,124 150,152 Q146,180 134,178 Q122,176 118,146 Q114,124 100,124 Q86,124 82,146 Q78,176 66,178 Q54,180 50,152 Q46,124 38,104 Q20,62 46,40 Q72,22 100,46 Z"
        fill="#fff"
      />
      <path
        d="M52,64 Q56,52 70,52"
        stroke="#8fbbe0"
        strokeWidth="7"
        fill="none"
      />
      <path
        className="t-blink"
        d="M164,14 V42 M150,28 H178"
        stroke={VIOLET}
        strokeWidth="8"
      />
    </>
  ),
  tareas: (
    <>
      <rect x="36" y="32" width="128" height="150" rx="10" fill={ICE} />
      <rect x="70" y="18" width="60" height="28" rx="8" fill={VIOLET} />
      {[76, 112, 148].map((y, i) => (
        <g key={y}>
          <path
            className="t-check"
            style={{ '--d': `${i * 0.5}s` } as CSSProperties}
            d={`M52,${y} L61,${y + 9} L78,${y - 10}`}
            pathLength="1"
            stroke="#2f7a5b"
            strokeWidth="8"
            fill="none"
          />
          <path d={`M94,${y} H146`} strokeWidth="6" />
        </g>
      ))}
    </>
  ),
  pagina: (
    <>
      <rect x="14" y="36" width="172" height="132" rx="10" fill={ICE} />
      <path
        d="M14,66 V46 Q14,36 24,36 H176 Q186,36 186,46 V66 Z"
        fill={VIOLET}
      />
      <circle cx="32" cy="51" r="4" fill="#fff" strokeWidth="0" />
      <circle cx="47" cy="51" r="4" fill="#fff" strokeWidth="0" />
      <text
        x="100"
        y="136"
        fontSize="58"
        fill={INK}
        stroke="none"
        textAnchor="middle"
      >
        &lt;/&gt;
      </text>
    </>
  ),
  bot: (
    <>
      <path
        className="t-plane"
        d="M12,96 L188,24 L156,170 L98,130 Z"
        fill={ICE}
      />
      <path
        className="t-plane"
        d="M188,24 L74,114 L82,162 L98,130 Z"
        fill={BLUE}
      />
    </>
  ),
  // El sobre de Zentra, con el billete asomado.
  sobre: (
    <>
      <rect x="34" y="34" width="132" height="90" rx="8" fill="#b9f27c" />
      <text
        x="100"
        y="84"
        fontSize="52"
        fill={INK}
        stroke="none"
        textAnchor="middle"
      >
        $
      </text>
      <path
        d="M12,84 L100,122 L188,84 V166 Q188,178 176,178 H24 Q12,178 12,166 Z"
        fill="#4c5bff"
      />
    </>
  ),
  camion: (
    <>
      <rect x="8" y="54" width="112" height="84" rx="7" fill={VIOLET} />
      <path d="M120,78 H156 L188,108 V138 H120 Z" fill={BLUE} />
      <path d="M132,90 H152 L170,108 H132 Z" fill={ICE} strokeWidth="4" />
      <path d="M4,138 H194 V150 H4 Z" fill="#2a3440" />
      <path
        d="M40,96 L58,112 L88,80"
        stroke="#fff"
        strokeWidth="10"
        fill="none"
      />
      {[46, 154].map((x) => (
        <g className="t-wheel" key={x}>
          <circle cx={x} cy="154" r="21" fill="#2a3440" />
          <circle cx={x} cy="154" r="8" fill={ICE} />
          <path d={`M${x},136 V142`} stroke={ICE} strokeWidth="4" />
        </g>
      ))}
    </>
  ),
};

export function Thing({ name }: { name: Art }) {
  return (
    <svg className="thing" viewBox="-8 -8 216 216" aria-hidden="true">
      <defs>
        <filter id="sticker" x="-10%" y="-10%" width="120%" height="120%">
          <feMorphology
            in="SourceAlpha"
            operator="dilate"
            radius="4"
            result="wide"
          />
          <feFlood floodColor="#fff" />
          <feComposite in2="wide" operator="in" />
          <feMerge>
            <feMergeNode />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>
      <g key={name} className="t-pop">
        <g
          filter="url(#sticker)"
          stroke={INK}
          strokeWidth="6"
          strokeLinejoin="round"
          strokeLinecap="round"
          fontFamily="'League Gothic', Impact, sans-serif"
        >
          {ART[name]}
        </g>
      </g>
    </svg>
  );
}
