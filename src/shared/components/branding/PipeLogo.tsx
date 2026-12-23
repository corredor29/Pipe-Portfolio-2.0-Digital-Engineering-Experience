import { Link } from 'react-router';
// Marca «pipe»: letras hechas con una sola tubería. El punto de la i es la gota que la recorre.
export function PipeLogo({ onSelect }: { onSelect?: () => void }) {
  return (
    <Link
      to="/"
      className="pipe-wordmark"
      aria-label="Pipe / Felipe Corredor"
      onClick={onSelect}
    >
      <svg className="pipe-mark" viewBox="0 -17 187 87" aria-hidden="true">
        <g
          fill="none"
          stroke="currentColor"
          strokeWidth="11"
          strokeLinejoin="round"
        >
          <path d="M12,66 V28 A18,18 0 1 1 30,46 H12" />
          <path d="M68,10 V34 Q68,46 80,46 H92" />
          <path d="M92,66 V28 A18,18 0 1 1 110,46 H92" />
          <path d="M144,28 H180 A18,18 0 1 0 174,41" />
        </g>
        <g fill="currentColor">
          <rect x="1" y="62" width="22" height="7" rx="1.5" />
          <rect x="81" y="62" width="22" height="7" rx="1.5" />
          <rect x="57" y="7" width="22" height="7" rx="1.5" />
        </g>
        <circle className="pipe-drop" cx="68" cy="-7.5" r="7.5" />
      </svg>
    </Link>
  );
}
