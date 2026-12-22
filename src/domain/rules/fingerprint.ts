import type { WarningTarget } from '../model/types';

export function createFingerprint(
    ruleId: string,
    targets: WarningTarget[],
): string {
    const ids = targets.map((target) => target.id).sort();
    const key = JSON.stringify([ruleId, ...ids]);

    let hash = 2166136261;
    for (let i = 0; i < key.length; i++) {
        hash = Math.imul(hash ^ key.charCodeAt(i), 16777619);
    }

    return (hash >>> 0).toString(16);
}