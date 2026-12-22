import type { ID, Projectstate, SceneEventRelation } from "../model/types";

export function linkSceneEvent(
    state: Projectstate,
    sceneId: ID,
    eventId: ID,
    relation:SceneEventRelation = 'occurs_during',
):Projectstate{
    if (!state.scenes[sceneId] || !state.events[eventId]) return state;
  const exists = state.sceneEvents.some(l => l.sceneId === sceneId && l.eventId === eventId);

  const sceneEvents = exists?
    state.sceneEvents.map(l =>
    l.sceneId === sceneId && l.eventId === eventId ? { ...l, relation } : l,):
    [...state.sceneEvents, { sceneId, eventId, relation }];

  return { ...state, sceneEvents };
};

export function unlinkSceneEvent(
    state:Projectstate,
    sceneId: ID,
    eventId:ID,
): Projectstate {
    return{...state, sceneEvents:state.sceneEvents.filter(l=>!(l.sceneId === sceneId && l.eventId === eventId))}


};

