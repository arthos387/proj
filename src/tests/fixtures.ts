import type { Projectstate, Scene, StoryEvent } from '../domain/model/types';

export const emptyState = (): Projectstate => ({
  chapters: {},
  scenes: {},
  events: {},
  sceneEvents: [],
  suppressions: [],
});

export const makeScene = (patch: Partial<Scene> = {}): Scene => ({
  id: 's1',
  title: 'Сцена',
  chapterId: null,
  order: 1,
  content: '',
  startAt: null,
  durationMin: null,
  ...patch,
});

export const makeEvent = (patch: Partial<StoryEvent> = {}): StoryEvent => ({
  id: 'e1',
  name: 'Событие',
  startAt: null,
  endAt: null,
  ...patch,
});