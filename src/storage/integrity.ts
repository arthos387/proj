import type { Projectstate } from '../domain/model/types';

export function findBrokenLinks(project:Projectstate):string[]{
    const issues: string[]=[];

    for (const [key,scene]of Object.entries(project.scenes)){
        if(scene.chapterId !== null && !(scene.chapterId in project.chapters)){
            issues.push(`что-то'${key}' и '${scene.id}' не совпадает`)
        }
    }

    for (const [key,chapter]of Object.entries(project.chapters)){
        if( key !== chapter.id){
            issues.push(`что-то'${key}' и '${chapter.id}' не совпадает`)
        }
}
return issues
}