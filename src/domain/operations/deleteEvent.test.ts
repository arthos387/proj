import { describe, it, expect } from "vitest";
import { deleteEvent } from "./deleteEvent";
import { emptyState,makeEvent,makeScene } from "../../tests/fixtures";

const make = ()=>({
    ...emptyState(),
    scenes: {s1: makeScene({id:'s1'})},
    events: {
        e1: makeEvent({id:'e1'}),
        e2: makeEvent({id:'e2'})},
    sceneEvents:[
        {sceneId:'s1', eventId: 'e1', relation: 'occurs_during' as const},
        {sceneId:'s1', eventId: 'e2', relation: 'references' as const}],
});

describe('deleteEvent', ()=>{
    it('удаляет событие и его связи', ()=>{
        const next = deleteEvent(make(),'e1');
        expect (next.events['e1']).toBeUndefined()
    });

    it ('связи других событий и сами сценф целы',()=>{
        const next = deleteEvent(make(),'e1');

        expect(next.sceneEvents).toHaveLength(1);
        expect(next.events['e2']).toBeDefined();
        expect(next.scenes['s1']).toBeDefined();
    });

    it('несуществующее событие ничего не меняет', ()=>{
        const state = make();

        expect(deleteEvent(state,'нет')).toBe(state);
    });

    it ('не меняет исходное состояние',()=>{
        const state = make();
        deleteEvent(state, 'e1');

        expect(state.events['e1']).toBeDefined();
        expect(state.sceneEvents).toHaveLength(2);
    });
});