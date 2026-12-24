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

export interface Row {
  name: Side | 'bug' | 'commit';
  played: number;
  won: number;
  lost: number;
  setsFor: number;
  setsAgainst: number;
  pts: number;
}

const row = (
  name: Row['name'],
  won: number,
  setsFor: number,
  against: number,
) =>
  ({
    name,
    played: 3,
    won,
    lost: 3 - won,
    setsFor,
    setsAgainst: against,
    pts: 3 + won,
  }) satisfies Row;
/** Jugadores inventados para la demo. */
const TABLE: readonly Row[] = [
  row('bug', 2, 5, 3),
  row('commit', 2, 4, 3),
  row('you', 1, 3, 4),
  row('hog', 1, 3, 5),
];

/** Todos contra todos, como en PingPongPage: 2 puntos por ganar y 1 por perder. */
export function standings(champion: Side | null): Row[] {
  return TABLE.map((player) => {
    if (!champion || (player.name !== 'you' && player.name !== 'hog'))
      return player;
    const won = player.name === champion;
    return {
      ...player,
      played: player.played + 1,
      won: player.won + Number(won),
      lost: player.lost + Number(!won),
      setsFor: player.setsFor + Number(won),
      setsAgainst: player.setsAgainst + Number(!won),
      pts: player.pts + (won ? 2 : 1),
    };
  }).sort(
    (a, b) =>
      b.pts - a.pts || b.setsFor - b.setsAgainst - (a.setsFor - a.setsAgainst),
  );
}
