import { describe, expect, it } from 'vitest';
import { point, rating, server, standings, winner } from './match';

describe('reglas de PingPongPage', () => {
  it('gana el set quien llega a 11 con dos de ventaja', () => {
    expect(winner({ you: 11, hog: 9 })).toBe('you');
    expect(winner({ you: 9, hog: 11 })).toBe('hog');
    expect(winner({ you: 11, hog: 10 })).toBeNull();
    expect(winner({ you: 10, hog: 8 })).toBeNull();
  });
  it('cambia el saque cada dos puntos y cada uno desde 10 a 10', () => {
    expect(server({ you: 0, hog: 0 })).toBe('you');
    expect(server({ you: 1, hog: 0 })).toBe('you');
    expect(server({ you: 1, hog: 1 })).toBe('hog');
    expect(server({ you: 10, hog: 10 })).toBe('you');
    expect(server({ you: 11, hog: 10 })).toBe('hog');
  });
  it('suma un punto sin cambiar el marcador anterior', () => {
    const before = { you: 8, hog: 8 };
    expect(point(before, 'you')).toEqual({ you: 9, hog: 8 });
    expect(before).toEqual({ you: 8, hog: 8 });
  });
  it('mueve el rating como el torneo real', () => {
    expect(rating(1000, true)).toBe(1030);
    expect(rating(1000, false)).toBe(985);
    expect(rating(505, false)).toBe(500);
  });
});

describe('tabla de la demo', () => {
  const places = (result: Parameters<typeof standings>[0]) =>
    standings(result).map((row) => row.name);
  it('empieza contigo de tercero', () => {
    expect(places(null)[2]).toBe('you');
  });
  it('te sube al primer puesto al ganar: 2 puntos y 1 al que pierde', () => {
    const rows = standings('you');
    expect(rows[0]).toMatchObject({ name: 'you', played: 4, pts: 6 });
    expect(rows.find((r) => r.name === 'hog')).toMatchObject({ pts: 5 });
  });
});
