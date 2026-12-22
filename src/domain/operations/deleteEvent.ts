import { ID,Projectstate } from "../model/types";

export function deleteEvent(
    state: Projectstate,
    eventId:ID,

):Projectstate{
    if (!state.events[eventId]) return state;

    const events = {...state.events};
    delete events[eventId];

    const sceneEvents = state.sceneEvents.filter(l=>l.eventId !== eventId);

    return {...state,events, sceneEvents};
};