import { emptyState } from "../../tests/fixtures";
import { describe, it, expect } from 'vitest';
import { createEvent } from "./createEvent";

describe('createEvent',()=>{
    it('добавляет событие без дат',()=>{
        const next = createEvent(emptyState(),{name:'коронация'});
        const [event] = Object.values(next.events);

        expect ( event.name).toBe('коронация');
        expect(event.startAt).toBeNull();
        expect(event.endAt).toBeNull()
    });
    it('не меняет исходное состояние', ()=>{
        const state = emptyState();
        createEvent(state,{name: 'коронвйия'});

        expect(Object.keys(state.events)).toHaveLength(0)
    });
})