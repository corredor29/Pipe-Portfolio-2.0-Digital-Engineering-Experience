export type Side = 'you' | 'hog';
export type Score = Record<Side, number>;

/** Set reglamentario de PingPongPage: 11 puntos y dos de ventaja. */
export function winner({ you, hog }: Score): Side | null {
  if (Math.max(you, hog) < 11 || Math.abs(you - hog) < 2) return null;
  return you > hog ? 'you' : 'hog';
}

/** Cada dos puntos cambia el saque; desde 10 a 10, cada punto. */
export function server({ you, hog }: Score): Side {
  const played = you + hog;
  const deuce = you >= 10 && hog >= 10;
  const turn = deuce ? played - 20 : Math.floor(played / 2);
  return turn % 2 === 0 ? 'you' : 'hog';
}

export function point(score: Score, side: Side): Score {
  return { ...score, [side]: score[side] + 1 };
}

/** Rating del circuito: +30 al ganar, -15 al perder y nunca menos de 500. */
export function rating(base: number, won: boolean): number {
  return Math.max(500, base + (won ? 30 : -15));
}
