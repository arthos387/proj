import { describe, it, expect } from 'vitest';
import { createChapter } from './createChapter';
import { emptyState } from '../../tests/fixtures';

describe('createChapter', () => {
  it('добавляет первую главу с номером 1', () => {
    const state = emptyState();

    const next = createChapter(state, { title: 'начало' });
    const [chapter] = Object.values(next.chapters);

    expect(chapter.title).toBe('начало');
    expect(chapter.order).toBe(1);
  });

  it('ставит новую главу в конец', () => {
    const state = {
      ...emptyState(),
      chapters: { c1: { id: 'c1', title: 'начало', order: 1 } },
    };

    const next = createChapter(state, { title: 'конец' });
    const added = Object.values(next.chapters).find(c => c.title === 'конец');

    expect(added?.order).toBe(2);
  });

  it('не меняет исходное состояние', () => {
    const state = emptyState();

    createChapter(state, { title: 'начало' });

    expect(Object.keys(state.chapters)).toHaveLength(0);
  });
});