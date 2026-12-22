import { it, describe, expect } from 'vitest';
import { emptyState, makeEvent, makeScene } from '../../tests/fixtures';
import { runRules } from './index';
import type { TimePoint } from '../model/types';

const DAY = 1440;
const day = (n: number): TimePoint => ({ at: n * DAY, precision: 'day' });

const base = () => ({
  ...emptyState(),
  scenes: { s1: makeScene({ id: 's1', startAt: day(1) }) },
  events: { e1: makeEvent({ id: 'e1', startAt: day(10), endAt: day(20) }) },
  sceneEvents: [
    { sceneId: 's1', eventId: 'e1', relation: 'occurs_during' as const },
  ],
});

describe('runRules', () => {
  it('находит нарушение', () => {
    expect(runRules(base()).active).toHaveLength(1);
  });

  it('подавленное уходит из active в suppressed', () => {
    const first = runRules(base());
    const state = {
      ...base(),
      suppressions: [
        {
          id: 'sup1',
          fingerprint: first.active[0].fingerprint,
          ruleId: 'R2',
          comment: 'флешфорвард по задумке',
          createdAt: '2026-12-13T00:00:00Z',
        },
      ],
    };
    const next = runRules(state);

    expect(next.active).toEqual([]);
    expect(next.suppressed).toHaveLength(1);
  });

  it('после исправления даты предупреждение исчезает', () => {
    const state = base();
    state.scenes.s1 = makeScene({ id: 's1', startAt: day(15) });

    expect(runRules(state).active).toEqual([]);
  });
});