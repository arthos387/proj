import type { ID, Chapter, Projectstate } from "../model/types";
type ChapterPatch = Partial<Pick<Chapter, 'title'>>;

export function updateChapter (
    state: Projectstate,
    chapterID: ID,
    patch: ChapterPatch,
): Projectstate {
    const chapter = state.chapters[chapterID];
    if (!chapter) return state;

    return {
        ...state,
        chapters: {...state.chapters, [chapterID]: {...chapter, ...patch}}
    };
}