import { describe, expect, it } from 'vitest';
import { HOURS, PATIENTS, busyAt, fresh, matches, open, wish } from './clinic';

describe('consultorio', () => {
  it('empieza con las citas de la demo', () => {
    const day = fresh();
    expect(busyAt(day, 540)).toBe('100');
    expect(busyAt(day, 660)).toBe('110');
    expect(busyAt(day, 750)).toBe('000');
    expect(busyAt(day, 900)).toBe('111');
  });
  it('cuenta los cupos libres sin el almuerzo ni la hora de cierre', () => {
    expect(open(fresh())).toBe(18);
  });
  it('sabe si la hora es la que pidió el paciente', () => {
    expect(matches('morning', 540)).toBe(true);
    expect(matches('morning', 900)).toBe(false);
    expect(matches('afternoon', 900)).toBe(true);
    expect(matches('any', 900)).toBe(true);
  });
  it('hay horas de sobra para la tanda y ofrece una fuera de horario', () => {
    expect(PATIENTS).toBeLessThanOrEqual(open(fresh()));
    expect(HOURS.at(-1)!.at).toBe(1080);
    expect(wish(0)).toBe('morning');
  });
});
