export function HeroTypography({ outline = false }: { outline?: boolean }) {
  const lines = (
    <>
      {['BEYOND', 'CODE.'].map((word, index) => (
        <span className={`fs-line fs-line-${index}`} key={word}>
          <span aria-hidden="true">{word}</span>
        </span>
      ))}
    </>
  );
  return outline ? (
    <div className="fs-title fs-outline" aria-hidden="true">
      {lines}
    </div>
  ) : (
    <h1
      className="fs-title"
      tabIndex={-1}
      aria-label="Felipe Corredor — Full Stack Developer. Beyond Code."
    >
      {lines}
    </h1>
  );
}
