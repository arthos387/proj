import { describe, it, expect } from "vitest";
import { updateEvent } from "./updateEvent";
import { emptyState, makeEvent } from "../../tests/fixtures";
import { TimePrecision } from "zod";

const make = () => ({
  ...emptyState(),
  events: { e1: makeEvent({ id: 'e1', name: 'коронация' }) },
});

describe('updateEvent', () => {
  it('меняет название и не трогает остальное', () => {
    const next = updateEvent(make(), 'e1', { name: 'свадьба' });

    expect(next.events['e1'].name).toBe('свадьба');
    expect(next.events['e1'].id).toBe('e1');
  });

  it('задаёт даты', () => {
    const start = { at: 1000, precision: 'day' as const };
    const next = updateEvent(make(), 'e1', { startAt: start });

    expect(next.events['e1'].startAt).toEqual(start);
  });

  it('несуществующее событие ничего не меняет', () => {
    const state = make();

    expect(updateEvent(state, 'нет', { name: 'X' })).toBe(state);
  });

  it('не меняет исходное состояние', () => {
    const state = make();
    updateEvent(state, 'e1', { name: 'свадьба' });

    expect(state.events['e1'].name).toBe('коронация');
  });
});