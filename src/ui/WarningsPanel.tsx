import { useMemo,useState } from "react";
import { runRules } from "../domain/rules";
import { useProjectStore } from "../store/projectStore";
import { useUiStore } from "../store/uiStore";
import { useStore } from "zustand";

export default function WarningsPanel(){
    const project = useProjectStore( s=>s.workspace.tabs[s.workspace.activeId].project,
    )
    const {suppressWarning, restoreWarning}=useProjectStore();
    const selectScene = useUiStore(s=>s.selectScene);
    const [showSuppressed, setShowSuppressed] = useState(false);

    const result = useMemo(()=>runRules(project),[project]);

    function suppress(w:(typeof result.active)[number]){
        const comment = window.prompt('Почему это не ошибка?');
        if(!comment||comment.trim()==='')return;
        suppressWarning(w.fingerprint,w.ruleId,comment.trim())
    }

    return(
        <section>
            <h3>Предупреждениия ({result.active.length})</h3>
            <ul>
                {result.active.map(w =>(
                    <li key={w.fingerprint}>
                        {w.severity==='error'}{w.message}{' '}
                        {w.primary.kind ==='scene'&&(
                            <button onClick={()=>selectScene(w.primary.id)}>Перейти</button>
                        )}{' '}
                        <button onClick={()=>suppress(w)}>Подавить</button>
                    </li>
                ))}
            </ul>

            {result.suppressed.length>0&&(<>
            <button onClick={()=>setShowSuppressed(v=>!v)}>
                {showSuppressed?'Скрыть':'показать'}подавленные({result.suppressed.length})
                </button>
                {showSuppressed && (
                <ul>
                    {result.suppressed.map(w=>(
                        <li key={w.fingerprint}>
                            {w.message}{' '}
                            <button onClick={()=> restoreWarning(w.fingerprint)}>Вернуть</button>
                        </li>
                    ))}
                </ul>)}</>)}
        </section>
    )
}