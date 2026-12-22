import type { ID, Projectstate, Scene } from "../model/types";
type ScenePatch = Partial<Pick<Scene, 'title' | 'content' | 'startAt' | 'durationMin'>>;

export function updateScene(
    state: Projectstate,
    sceneID: ID,
    patch: ScenePatch,
): Projectstate{
    const scene = state.scenes[sceneID];
    if (!scene) return state;

    return {
        ...state,
        scenes: {...state.scenes, [sceneID]: {...scene, ...patch}}

    };
}