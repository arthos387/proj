import type { ID, Projectstate, SceneEvent, StoryEvent } from "../model/types";
type EventPath = Partial<Pick<StoryEvent, 'name'| 'startAt' | 'endAt'>>;

export function updateEvent(
    state: Projectstate,
    eventId: ID,
    patch:EventPath
): Projectstate{
    const event = state.events[eventId];
    if (!event) return state;
    return{
        ...state,
        events:{...state.events, [eventId]:{...event, ...patch}}
    }

}