import type { Scene } from "../domain/model/types";
import { useEffect,useState } from "react";
import { dateToTimePoint,timePointToDateString } from "../domain/time/convert";
import { useProjectStore } from "../store/projectStore";
import { useUiStore } from "../store/uiStore";

export function SceneRow ({scene}:{scene:Scene}){
    
    const project = useProjectStore(
        s => s.workspace.tabs[s.workspace.activeId].project,
    );
    const {setEventDates, linkEvent, unlinkEvent, removeScene, setSceneDate} = useProjectStore()
    const selectedsceneId = useUiStore(s => s.selectedSceneId);

    const links = project.sceneEvents.filter(l =>l.sceneId === scene.id);
    const linkIds = new Set(links.map(l => l.eventId));
    const avaible = Object.values(project.events).filter(e => !linkIds.has(e.id));
    const saved = scene.startAt ? timePointToDateString(scene.startAt) : '';
    const [draft, setDraft] = useState(saved);

    useEffect(() => {
        setDraft(saved);
        }, [saved]);

    function commitDate() {
        if (draft === saved) return;
        setSceneDate(scene.id, draft === '' ? null : dateToTimePoint(draft));
    }


    return(
        <div>
            <li>
                <span style={{fontWeight:scene.id === selectedsceneId ? 'bold':'normal'}}> {scene.order}. {scene.title}</span>{' '}
                <input
                    type="date"
                    value={draft}
                    onChange={e => setDraft(e.target.value)}
                    onBlur={commitDate}
                />{''}
                {links.map(l=>(<span key={l.eventId}>[{project.events[l.eventId]?.name??'?'}{' '}
                    <button onClick={()=>unlinkEvent(scene.id,l.eventId)}>x</button>]{' '}
                </span>))}
                <select
                value=''
                onChange={e=>e.target.value&&linkEvent(scene.id,e.target.value)}>
                    <option value=''>связь с событием...</option>
                    {avaible.map(ev =>(
                        <option key={ev.id}
                        value={ev.id}>{ev.name}</option>
                    ))}
                </select>{' '}
                <button onClick={()=>removeScene(scene.id)}>x</button>
            </li>
        </div>
    )
}