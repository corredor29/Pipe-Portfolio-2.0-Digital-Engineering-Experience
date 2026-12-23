import { Link } from 'react-router';
import { PipeMark } from './PipeArrow';
export function PipeLogo({ onSelect }: { onSelect?: () => void }) {
  return (
    <Link
      to="/"
      className="pipe-wordmark"
      aria-label="Pipe / Felipe Corredor"
      onClick={onSelect}
    >
      pipe
      <PipeMark />
    </Link>
  );
}
