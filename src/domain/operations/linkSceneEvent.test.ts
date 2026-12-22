import { describe, it, expect } from 'vitest';
import { linkSceneEvent, unlinkSceneEvent } from './linkSceneEvents';
import { emptyState, makeEvent,makeScene } from '../../tests/fixtures';

const make = () => ({
  ...emptyState(),
  scenes: { s1: makeScene({ id: 's1' }), s2: makeScene({ id: 's2' }) },
  events: { e1: makeEvent({ id: 'e1' }) },
});

describe('linkSceneEvent', () => {
  it('создаёт связь occurs_during по умолчанию', () => {
    const next = linkSceneEvent(make(), 's1', 'e1');

    expect(next.sceneEvents).toEqual([
      { sceneId: 's1', eventId: 'e1', relation: 'occurs_during' },
    ]);
  });

  it('повторная связь не дублируется, а меняет relation', () => {
    const once = linkSceneEvent(make(), 's1', 'e1', 'occurs_during');
    const twice = linkSceneEvent(once, 's1', 'e1', 'references');

    expect(twice.sceneEvents).toHaveLength(1);
    expect(twice.sceneEvents[0].relation).toBe('references');
  });

  it('одно событие можно связать с несколькими сценами', () => {
    const a = linkSceneEvent(make(), 's1', 'e1');
    const b = linkSceneEvent(a, 's2', 'e1');

    expect(b.sceneEvents).toHaveLength(2);
  });

  it('несуществующее событие или сцена ничего не меняют', () => {
    const state = make();

    expect(linkSceneEvent(state, 's1', 'нет')).toBe(state);
    expect(linkSceneEvent(state, 'нет', 'e1')).toBe(state);
  });

  it('не меняет исходное состояние', () => {
    const state = make();
    linkSceneEvent(state, 's1', 'e1');

    expect(state.sceneEvents).toHaveLength(0);
  });
});

describe('unlinkSceneEvent', () => {
  it('убирает только указанную пару', () => {
    const a = linkSceneEvent(make(), 's1', 'e1');
    const b = linkSceneEvent(a, 's2', 'e1');
    const next = unlinkSceneEvent(b, 's1', 'e1');

    expect(next.sceneEvents).toHaveLength(1);
    expect(next.sceneEvents[0].sceneId).toBe('s2');
  });
});