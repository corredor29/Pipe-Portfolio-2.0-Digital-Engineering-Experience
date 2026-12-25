/** El consultorio: tres odontólogos y un día de citas. El horario lo decide el C#. */
export const HOURS = [
  { time: '8:00', at: 480 },
  { time: '9:00', at: 540 },
  { time: '10:00', at: 600 },
  { time: '11:00', at: 660 },
  { time: '12:30', at: 750 },
  { time: '14:00', at: 840 },
  { time: '15:00', at: 900 },
  { time: '16:00', at: 960 },
  { time: '17:00', at: 1020 },
  { time: '18:00', at: 1080 },
] as const;
export const PATIENTS = 8;

export type Wish = 'morning' | 'afternoon' | 'any';
const WISHES: readonly Wish[] = ['morning', 'any', 'afternoon'];
export const wish = (n: number): Wish => WISHES[n % WISHES.length]!;
export const matches = (w: Wish, at: number) =>
  w === 'any' || (w === 'morning' ? at < 720 : at >= 840);

export interface Booking {
  at: number;
  dentist: number;
  /** Número del paciente; 0 si la cita ya estaba. */
  patient: number;
}
const taken = (at: number, dentist: number): Booking => ({
  at,
  dentist,
  patient: 0,
});
export const fresh = (): Booking[] => [
  taken(540, 1),
  taken(660, 1),
  taken(660, 2),
  taken(900, 1),
  taken(900, 2),
  taken(900, 3),
];

/** Una letra por odontólogo: 1 ya tiene cita a esa hora. */
export const busyAt = (day: readonly Booking[], at: number) =>
  [1, 2, 3]
    .map((n) => Number(day.some((b) => b.at === at && b.dentist === n)))
    .join('');

/** Cupos que quedan, sin contar el almuerzo ni la hora de cierre. */
export const open = (day: readonly Booking[]) =>
  HOURS.filter((h) => h.at !== 750 && h.at < 1080).reduce(
    (sum, h) => sum + busyAt(day, h.at).split('0').length - 1,
    0,
  );
