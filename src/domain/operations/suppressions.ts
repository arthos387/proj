import type { Suppression, Projectstate } from "../model/types";

type NewSuppression = Pick<Suppression,'fingerprint'|'ruleId'|'comment'>

export function addSuppresions(state:Projectstate, {fingerprint,ruleId,comment}:NewSuppression): Projectstate{
    const trimmedComment = comment.trim();

    if (trimmedComment.length ===0){
        return state;
    }

    if (state.suppressions.some(item => item.fingerprint === fingerprint)) {
    return state;
    }

    const newSuppression:Suppression = {
        id: crypto.randomUUID(),
        fingerprint,
        ruleId,
        comment:trimmedComment,
        createdAt: new Date().toISOString(),
    };

    return{
        ...state, suppressions:[...state.suppressions, newSuppression]
    }
}
export function removeSuppression(state: Projectstate, id: string): Projectstate {
    const next = state.suppressions.filter(item => item.id !== id);
    return next.length === state.suppressions.length
        ? state
        : { ...state, suppressions: next };
}
