import type { Chapter, ID, Projectstate } from "../model/types";
import { deleteScene } from "./deleteScene";

export type SceneAction = 'detach' | 'delete';

export function deleteChapter ( 
    state: Projectstate, 
    chapterId: ID,
    options: {scenes: SceneAction}={scenes:'detach'},
    ):Projectstate{
    if(!state.chapters[chapterId]) return state; //если нет такой главы, ничего не меняем

//оставшиеся главы без удаляемой
    const remaining = Object.values(state.chapters)
    .filter(chapter => chapter.id !== chapterId)
    .sort((a,b) => a.order - b.order);

//собираем новый словарь
    const chapters: Record<ID, Chapter> ={};
    remaining.forEach((chapter, index)=>{
        chapters[chapter.id] = {...chapter,order:index+1};
    });
    const ownScenes = Object.values(state.scenes)
    .filter(scene => scene.chapterId === chapterId)
    .sort((a,b)=>a.order - b.order);

    const scenes = { ...state.scenes};

    if (options.scenes === 'delete'){
        ownScenes.forEach(scene =>{
            delete scenes[scene.id];
        });
    } else {
        const alreadyWithoutChapter = Object.values(state.scenes)
        .filter(scene => scene.chapterId === null,).length;

        ownScenes.forEach((scene, index) => {
            scenes[scene.id]={
                ...scene,
                chapterId: null,
                order: alreadyWithoutChapter +index+1,
            };
        });
    }
    if (options.scenes === 'delete') {
  let next: Projectstate = { ...state, chapters, scenes: state.scenes };
  ownScenes.forEach(scene => {
    next = deleteScene(next, scene.id);
  });
  return next;
}

    return{...state, chapters, scenes};
}
