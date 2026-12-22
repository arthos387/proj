import { describe, it, expect } from 'vitest';
import type { Projectstate } from '../model/types';
import { deleteScene } from './deleteScene';
import { emptyState, makeScene, makeEvent } from '../../tests/fixtures';

const makeState = (): Projectstate => ({
  ...emptyState(),
    chapters:{
        c1:{id:'c1', title:'начало', order:1},
        c2: { id:'c2', title:'конец', order:2},
    },
    scenes:{
    s1: makeScene({ id: 's1', title: 'пир', chapterId: 'c1', order: 1 }),
    s2: makeScene({ id: 's2', title: 'бегство', chapterId: 'c1', order: 2 }),
    s3: makeScene({ id: 's3', title: 'погоня', chapterId: 'c1', order: 3 }),
    s4: makeScene({ id: 's4', title: 'финал', chapterId: 'c2', order: 1 }),
    },
});

describe('deleteScene', ()=>{
    it('удаляет сцену', ()=>{
        const next = deleteScene(makeState(),'s2');

        expect(next.scenes['s2']).toBeUndefined();
        expect(Object.keys(next.scenes)).toHaveLength(3);
    });

    it('пересчитывает порядок сцен той же главы', ()=>{
        const next = deleteScene(makeState(), 's2');

        expect(next.scenes['s1'].order).toBe(1);
        expect(next.scenes['s3'].order).toBe(2);
    });

    it('не трогает сены других глав', ()=>{
        const next = deleteScene(makeState(), 's2');

        expect(next.scenes['s4'].order).toBe(1);
        expect(next.scenes['s4'].chapterId).toBe('c2');
    });

    it('несуществующий id ничего не меняет', ()=>{
        const state = makeState();

        expect(deleteScene(state, 'aaa')).toBe(state);
    });

    it('не меняет исходное состояние', ()=>{
        const state = makeState();

        deleteScene(state, 's2');

        expect(state.scenes['s2']).toBeDefined();
        expect(state.scenes['s3'].order).toBe(3);
    });

    it('удаляет связи сцены с событиями, чужие не трогает', () => {
  const state = {
    ...makeState(),
    events: { e1: makeEvent({ id: 'e1' }) },
    sceneEvents: [
      { sceneId: 's1', eventId: 'e1', relation: 'occurs_during' as const },
      { sceneId: 's4', eventId: 'e1', relation: 'occurs_during' as const },
    ],
  };

  const next = deleteScene(state, 's1');

  expect(next.sceneEvents).toHaveLength(1);
  expect(next.sceneEvents[0].sceneId).toBe('s4');
  expect(next.events['e1']).toBeDefined(); // событие осталось
});
});