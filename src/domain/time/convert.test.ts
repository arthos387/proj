import { describe, it, expect } from 'vitest';
import { dateToTimePoint, timePointToDateString } from './convert';
import { before } from './compare';

describe('convert', () => {
  it('туда и обратно возвращает ту же дату', () => {
    for (const d of ['2027-01-05', '2026-12-30', '0100-06-15']) {
      const tp = dateToTimePoint(d)!;
      expect(timePointToDateString(tp)).toBe(d);
    }
  });

  it('пустая и кривая строки дают null', () => {
    expect(dateToTimePoint('')).toBeNull();
    expect(dateToTimePoint('abc')).toBeNull();
    expect(dateToTimePoint('2027-13-01')).toBeNull();
  });

  it('порядок дат сохраняется в before', () => {
    const a = dateToTimePoint('2027-01-03')!;
    const b = dateToTimePoint('2027-01-05')!;
    expect(before(a, b)).toBe(true);
    expect(before(b, a)).toBe(false);
  });

  it('точность day', () => {
    expect(dateToTimePoint('2027-01-05')?.precision).toBe('day');
  });
});