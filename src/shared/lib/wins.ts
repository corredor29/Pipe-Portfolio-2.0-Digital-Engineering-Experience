export const GAMES = ['smart', 'nexus', 'pingpong'] as const;
export type Game = (typeof GAMES)[number];

const KEY = 'portfolio-wins';
const CHANGE = 'wins:change';

/** Retos superados, en el orden en que se lograron. */
export function wins(): Game[] {
  try {
    const saved: unknown = JSON.parse(localStorage.getItem(KEY) || '[]');
    return Array.isArray(saved)
      ? GAMES.filter((game) => saved.includes(game)).sort(
          (a, b) => saved.indexOf(a) - saved.indexOf(b),
        )
      : [];
  } catch {
    return [];
  }
}

export function win(game: Game) {
  const done = wins();
  if (done.includes(game)) return;
  try {
    localStorage.setItem(KEY, JSON.stringify([...done, game]));
  } catch {
    return;
  }
  window.dispatchEvent(new Event(CHANGE));
}

export function onWins(run: () => void): () => void {
  window.addEventListener(CHANGE, run);
  return () => window.removeEventListener(CHANGE, run);
}
