import type { Projectstate, ID, StoryEvent } from "../model/types";

export function createEvent (
    state: Projectstate,
    data: {name: string},
):Projectstate{
    const id: ID = crypto.randomUUID();
    const event: StoryEvent = {id, name: data.name, startAt: null, endAt:null};
    return {...state, events:{...state.events, [id]: event}}
}