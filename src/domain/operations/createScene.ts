import type { ID, Projectstate, Scene } from "../model/types";

export function createScene (
    state: Projectstate,
    data: {title: string; chapterId: ID | null},
): Projectstate{
    const id = crypto.randomUUID();
    const order = Object.values(state.scenes).filter(scene=>scene.chapterId === data.chapterId).length+1;
    const scene: Scene = {
    id,
    title: data.title,
    chapterId: data.chapterId,
    order,
    content: '',
    startAt: null,
    durationMin: null,
  };
    return{...state, scenes: {...state.scenes, [id]: scene} };
}