import type { ID, Projectstate, Scene } from '../model/types';

export function moveScene(
  state: Projectstate,
  sceneId: ID,
  toChapterId: ID | null,
  toOrder: number,
): Projectstate {
  const moving = state.scenes[sceneId];
  if (!moving) return state;
  if (toChapterId !== null && !state.chapters[toChapterId]) return state;

  const scenes: Record<ID, Scene> = { ...state.scenes };

  Object.values(state.scenes)
    .filter(s => s.chapterId === moving.chapterId && s.id !== sceneId)
    .sort((a, b) => a.order - b.order)
    .forEach((s, i) => {
      scenes[s.id] = { ...s, order: i + 1 };
    });

  const target = Object.values(state.scenes)
    .filter(s => s.chapterId === toChapterId && s.id !== sceneId)
    .sort((a, b) => a.order - b.order);

  const position = Math.min(Math.max(toOrder, 1), target.length + 1);
  const result = [...target];
  result.splice(position - 1, 0, moving);
  

  result.forEach((s, i) => {
    scenes[s.id] = { ...s, chapterId: toChapterId, order: i + 1 };
  });
  

  return { ...state, scenes };
}