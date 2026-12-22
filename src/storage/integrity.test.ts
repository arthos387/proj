import { describe, it, expect } from 'vitest';
import { findBrokenLinks } from './integrity';
import type { Projectstate } from '../domain/model/types';
import { emptyState } from '../tests/fixtures';

const good = (): Projectstate => ({
  ...emptyState(),
  chapters: { c1: { id: 'c1', title: 'А', order: 1 } },
  scenes: {
    s1: {
      id: 's1', title: 'Пир', chapterId: 'c1', order: 1, content: '',
      startAt: null, durationMin: null,
    },
  },
});

describe('findBrokenLinks', () => {
  it('корректный проект без проблем', () => {
    expect(findBrokenLinks(good())).toEqual([]);
  });

  it('сцена ссылается на несуществующую главу', () => {
    const p = good();
    p.scenes['s1'].chapterId = 'нет';

    expect(findBrokenLinks(p)).toHaveLength(1);
  });

  it('сцена без главы допустима', () => {
    const p = good();
    p.scenes['s1'].chapterId = null;

    expect(findBrokenLinks(p)).toEqual([]);
  });

  it('ключ не совпадает с id', () => {
    const p = good();
    p.chapters['c1'].id = 'другой';

    expect(findBrokenLinks(p)).toHaveLength(1);
  });
});