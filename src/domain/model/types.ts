export type ID = string;
export interface Chapter{
    id: ID;
    title: string;
    order: number;

}

export interface Scene {
    id: ID;
    chapterId: ID | null;
    title: string;
    order: number;
    content: string;
    startAt: TimePoint|null;
    durationMin: number|null;

}

export interface Projectstate {
    chapters: Record<ID, Chapter>;
    scenes: Record<ID, Scene>;
    events: Record<ID, Event>;
    sceneEvents: SceneEvent[];
    suppressions:Suppression[];
}

export type Precision = 'year'| 'month'|'day'|'minute';

export interface TimePoint{
    at: number;
    precision: Precision;
}

export interface Event{
    id: ID;
    name: string;
    startAt: TimePoint|null;
    endAt: TimePoint | null;
}
export interface StoryEvent {
  id: ID;
  name: string;
  startAt: TimePoint | null;
  endAt: TimePoint | null;
}

export type SceneEventRelation = 'occurs_during'|'references';

export interface SceneEvent {
    sceneId: ID;
    eventId: ID;
    relation: SceneEventRelation;
}

export interface Suppression {
    id:ID;
    fingerprint:string;
    ruleId: string;
    comment: string;
    createdAt: string;
}

export interface WarningTarget {
    kind: 'scene' | 'event';
    id: ID;
}

export interface Warning {
    ruleId: string;
    severity: 'error' | 'warning' | 'notice';
    message: string;
    primary: WarningTarget;
    targets: WarningTarget[];
    fingerprint: string;
}

export interface RunResult {
  active: Warning[];       // показываются в панели
  suppressed: Warning[];   // скрыты пользователем, видны в отдельном списке
}

