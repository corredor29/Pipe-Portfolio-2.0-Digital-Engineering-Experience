export function PipeArrow({
  direction = 'down',
  className = '',
}: {
  direction?: 'down' | 'up';
  className?: string;
}) {
  return (
    <svg
      className={`bc-arrow ${direction === 'up' ? 'bc-arrow--up' : ''} ${className}`}
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M10 9v14h13l30 30M53 53V31M53 53H31"
        stroke="currentColor"
        strokeWidth="2"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
}
export function PipeMark() {
  return (
    <svg className="bc-mark" viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <path d="M6 26V6h20v12H6M18 6v20" stroke="currentColor" strokeWidth="2" />
    </svg>
  );
}
