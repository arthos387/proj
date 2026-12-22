import type { Precision, TimePoint } from '../model/types';

const MINUTES: Record<Precision, number> = {
  minute: 1,
  day: 1440,
  month: 30 * 1440,
  year: 365 * 1440,
};


const COARSENESS: Record<Precision, number> = {
  year: 0,
  month: 1,
  day: 2,
  minute: 3,
};

function coarser(a: Precision, b: Precision): Precision {
  return COARSENESS[a] <= COARSENESS[b] ? a : b;
}

export function before(a: TimePoint, b: TimePoint): boolean {
  const size = MINUTES[coarser(a.precision, b.precision)];
  return Math.floor(a.at / size) < Math.floor(b.at / size);
}