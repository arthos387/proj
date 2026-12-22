import type { Projectstate, RunResult, Warning } from '../model/types';
import { validationSceneEvents } from './r2SceneEvent';

export function runRules(project: Projectstate): RunResult {
  const all: Warning[] = [
    ...validationSceneEvents(
      Object.values(project.scenes),
      Object.values(project.events),
      project.sceneEvents,
    ),
  ];

  const hidden = new Set(project.suppressions.map(s => s.fingerprint));

  return {
    active: all.filter(w => !hidden.has(w.fingerprint)),
    suppressed: all.filter(w => hidden.has(w.fingerprint)),
  };
}