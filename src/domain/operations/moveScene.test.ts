// moveScene.test.ts
import { describe, it, expect } from 'vitest';
import { moveScene } from './moveScene';
import type { Projectstate } from '../model/types';
import { emptyState,makeScene, makeEvent } from '../../tests/fixtures';

const makeState = (): Projectstate => ({
  ...emptyState(),
  chapters: {
    c1: { id: 'c1', title: 'А', order: 1 },
    c2: { id: 'c2', title: 'Б', order: 2 },
  },
  scenes: {
    s1: makeScene({ id: 's1', title: 'пир', chapterId: 'c1', order: 1 }),
    s2: makeScene({ id: 's2', title: 'бегство', chapterId: 'c1', order: 2 }),
    s3: makeScene({ id: 's3', title: 'погоня', chapterId: 'c1', order: 3 }),
    s4: makeScene({ id: 's4', title: 'финал', chapterId: 'c2', order: 1 }),
  },
});

describe('moveScene', () => {
  it('переставляет сцену внутри главы', () => {
    const next = moveScene(makeState(), 's3', 'c1', 1);

    expect(next.scenes['s3'].order).toBe(1);
    expect(next.scenes['s1'].order).toBe(2);
    expect(next.scenes['s2'].order).toBe(3);
  });

  it('переносит в другую главу и закрывает дыру в старой', () => {
    const next = moveScene(makeState(), 's2', 'c2', 1);

    expect(next.scenes['s2'].chapterId).toBe('c2');
    expect(next.scenes['s2'].order).toBe(1);
    expect(next.scenes['s3'].order).toBe(2);
    expect(next.scenes['s1'].order).toBe(1); 
  });

  it('позиция больше возможной ставит в конец', () => {
    const next = moveScene(makeState(), 's1', 'c2', 99);

    expect(next.scenes['s1'].order).toBe(2);
  });

  it('не меняет исходное состояние', () => {
    const state = makeState();
    moveScene(state, 's3', 'c1', 1);

    expect(state.scenes['s3'].order).toBe(3);
  });
  it('сохраняет события, связи и даты сцены', () => {
  const state = {
    ...makeState(),
    events: { e1: makeEvent({ id: 'e1' }) },
    sceneEvents: [{ sceneId: 's1', eventId: 'e1', relation: 'occurs_during' as const }],
  };
  const next = moveScene(state, 's1', 'c2', 1);

  expect(next.events['e1']).toBeDefined();
  expect(next.sceneEvents).toHaveLength(1);
  expect(next.scenes['s1'].startAt).toBe(state.scenes['s1'].startAt);
});
it('несуществующая глава ничего не меняет', () => {
  const state = makeState();

  expect(moveScene(state, 's1', 'нет-такой', 1)).toBe(state);
});
});