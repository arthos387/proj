import { describe, it, expect } from "vitest";
import { updateScene } from "./updateScene";
import type { Projectstate } from "../model/types";
import { emptyState, makeScene } from "../../tests/fixtures";

const makeState = (): Projectstate => ({
  ...emptyState(),
    chapters: {},
    scenes: {
        s1: makeScene({ id: 's1', title: 'пир', chapterId: 'c1', order: 1 }),
    },
});

describe('updateScene', ()=>{
    it ('меняет название и не трогает остальное', ()=>{
        const next = updateScene(makeState(), 's1',{title:'бал'});
        expect(next.scenes['s1'].title).toBe('бал');
        expect(next.scenes['s1'].order).toBe(1)
    });

    it('меняет исходное состояние', ()=>{
        const state = makeState();
        updateScene(state, 's1', {title:'бал'});

        expect(state.scenes['s1'].title).toBe('пир');
    });
    it('задаёт дату сцены и не трогает название', () => {
        const start = { at: 1440, precision: 'day' as const };
        const next = updateScene(makeState(), 's1', { startAt: start });

        expect(next.scenes['s1'].startAt).toEqual(start);
        expect(next.scenes['s1'].title).toBe('пир');
    });
    it('сбрасывает дату в null', () => {
        const withDate = updateScene(makeState(), 's1', {
        startAt: { at: 1440, precision: 'day' },
        });
        const next = updateScene(withDate, 's1', { startAt: null });

        expect(next.scenes['s1'].startAt).toBeNull();
    });
});