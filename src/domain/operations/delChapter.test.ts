import {describe, it, expect} from 'vitest'
import { deleteChapter } from './delChapter'
import type { Projectstate } from '../model/types'
import { emptyState, makeScene } from '../../tests/fixtures';


const makeState = (): Projectstate => ({
  ...emptyState(),
  chapters: {
    c1: { id: 'c1', title: 'начало', order: 1 },
    c2: { id: 'c2', title: 'конец', order: 2 },
  },
  scenes: {
    s1: makeScene({ id: 's1', title: 'пир', chapterId: 'c1', order: 1 }),
    s2: makeScene({ id: 's2', title: 'бегство', chapterId: 'c1', order: 2 }),
    s3: makeScene({ id: 's3', title: 'финал', chapterId: 'c2', order: 1 }),
  },
});
describe('deleteChapter',()=>{
    it('удаляет главу, а ее сцены остаются без главы',()=>{
        const next = deleteChapter(makeState(), 'c1');
        expect(next.chapters['c1']).toBeUndefined();
        expect(next.scenes['s1'].chapterId).toBeNull();
        expect(next.scenes['s2'].chapterId).toBeNull();
        expect(Object.keys(next.scenes)).toHaveLength(3);
    });

    it('пересчитывает порядок оставшихся глав', ()=>{
        const next = deleteChapter(makeState(), 'c1');

        expect(next.chapters['c2'].order).toBe(1);

    });

    it('не трогает сцены других глав',()=>{
        const next = deleteChapter(makeState(), 'c1');
        expect(next.scenes['s3'].chapterId).toBe('c2');
    });

    it('не меняет исходное состояние', ()=>{
        const state = makeState();
        deleteChapter(state, 'c1');

        expect(state.chapters['c1']).toBeDefined();
        expect(state.scenes['s1'].chapterId).toBe('c1');
    });

    it('с опцией delete удаляет из сцены главы', ()=>{
        const next = deleteChapter(makeState(), 'c1', {scenes: 'delete'});

        expect(next.chapters['c1']).toBeUndefined();
        expect(next.scenes['s1']).toBeUndefined();
        expect(next.scenes['s2']).toBeUndefined();
        expect(next.scenes['s3']).toBeDefined();
    });

});