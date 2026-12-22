import { describe, it, expect } from 'vitest';
import { wrap, unwrap } from './envelope';
import { emptyState } from '../tests/fixtures';

const project = emptyState();

describe('envelope', () => {
  it('туда и обратно возвращает тот же проект', () => {
    expect(unwrap(wrap(project))).toEqual(project);
  });

  it('мусор даёт null', () => {
    expect(unwrap(null)).toBeNull();
    expect(unwrap('текст')).toBeNull();
    expect(unwrap({})).toBeNull();
  });

  it('версия новее текущей даёт null', () => {
    expect(unwrap({ schemaVersion: 999, project })).toBeNull();
  });

  it('версия 1 мигрирует в 2', () => {
    const old = {
      schemaVersion: 1,
      project: {
        chapters: {},
        scenes: {
          s1: { id: 's1', title: 'Пир', chapterId: null, order: 1, content: '' },
        },
      },
    };
    const p = unwrap(old);
    expect(p?.events).toEqual({});
    expect(p?.scenes['s1'].startAt).toBeNull();
  });
});