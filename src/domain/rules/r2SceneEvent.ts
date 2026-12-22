import type {
  Scene,
  SceneEvent,
  StoryEvent,
  Warning,
  WarningTarget,
} from '../model/types';
import { before } from '../time/compare';
import { createFingerprint } from './fingerprint';

type SceneLike = Pick<Scene, 'id' | 'startAt'>;

export function validationSceneEvents(
  scenes: SceneLike[],
  events: StoryEvent[],
  relations: SceneEvent[],
): Warning[] {
  const warnings: Warning[] = [];

  const sceneMap = new Map(scenes.map(s => [s.id, s]));
  const eventMap = new Map(events.map(e => [e.id, e]));

  for (const rel of relations) {
    if (rel.relation !== 'occurs_during') continue;

    const scene = sceneMap.get(rel.sceneId);
    const event = eventMap.get(rel.eventId);
    if (!scene || !event || scene.startAt === null) continue;

    const sceneStart = scene.startAt;
    let message: string;

    if (event.startAt !== null && before(sceneStart, event.startAt)) {
      message = 'сцена раньше начала события';
    } else if (event.endAt !== null && before(event.endAt, sceneStart)) {
      message = 'сцена позже окончания события';
    } else {
      continue;
    }

    const ruleId = 'R2';
    const primary: WarningTarget = { kind: 'scene', id: scene.id };
    const targets: WarningTarget[] = [primary, { kind: 'event', id: event.id }];

    warnings.push({
      ruleId,
      severity: 'error',
      message,
      primary,
      targets,
      fingerprint: createFingerprint(ruleId, targets),
    });
  }

  return warnings;
}