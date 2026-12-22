import type { Chapter, Projectstate } from "../model/types";
//добавление главы
export function createChapter (
    state: Projectstate,
    data: {title: string},
):Projectstate{
    const id = crypto.randomUUID();
    const order = Object.keys(state.chapters).length+1;
    //считает сколько глав уже есть(фильтр не нужен, тк главы не вложены друг в друга, у них общий список)
    //+1 савит новую главу в конец
    const chapter: Chapter = { id, title:data.title, order};
    return {...state, chapters: {...state.chapters,[id]:chapter}};
    //копирует состояние и подменяет только словарь глав
}
