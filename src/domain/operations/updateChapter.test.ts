import { describe, it, expect } from 'vitest';
import { updateChapter } from './updateChapter';
import type { Projectstate } from '../model/types';
import { emptyState } from '../../tests/fixtures';

const makeState = (): Projectstate => ({
  ...emptyState(),
  chapters: { c1: { id: 'c1', title: 'Начало', order: 1 } },
  scenes: {},
});

describe('updateChapter', () => {
  it('меняет название и не трогает порядок', () => {
    const next = updateChapter(makeState(), 'c1', { title: 'Пролог' });

    expect(next.chapters['c1'].title).toBe('Пролог');
    expect(next.chapters['c1'].order).toBe(1);
  });

  it('несуществующая глава ничего не меняет', () => {
    const state = makeState();

    expect(updateChapter(state, 'нет', { title: 'X' })).toBe(state);
  });

  it('не меняет исходное состояние', () => {
    const state = makeState();
    updateChapter(state, 'c1', { title: 'Пролог' });

    expect(state.chapters['c1'].title).toBe('Начало');
  });
});