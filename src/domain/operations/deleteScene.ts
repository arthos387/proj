import type { ID, Projectstate } from "../model/types";

export function deleteScene(state:Projectstate, sceneId: ID): Projectstate{
    const target = state.scenes[sceneId];

    if (!target)return state;
    
    const scenes = { ...state.scenes};//копия словаря без удаленной сцены
    delete scenes[sceneId];

    const siblings = Object.values(scenes)//соседи - сценф той же главы по порядку
    .filter(scene => scene.chapterId === target.chapterId)
    .sort((a,b)=> a.order - b.order);

    siblings.forEach((scene, index)=>{//нумеруем заново
        scenes[scene.id]={...scene,order:index+1};
    });
    return{...state, scenes, sceneEvents: state.sceneEvents.filter(l=>l.sceneId !==sceneId)}
}