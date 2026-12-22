import { TimePoint } from '../domain/model/types';
import { dateToTimePoint, timePointToDateString } from '../domain/time/convert';
import { useProjectStore } from '../store/projectStore';


export default function EventPanel() {
  const project = useProjectStore(
    s => s.workspace.tabs[s.workspace.activeId].project,
  );
  const { addEvent, removeEvent, setEventDates,renameEvent} = useProjectStore();

  const events = Object.values(project.events);
  
  return(
    <div>
        <div>
            <button onClick={()=>addEvent('Новое событие')}>+ Событие</button>
        </div>
        {events.map((event)=>(
            <div
            key={event.id}>
                <input
                type='text'
                value={event.name}
                onChange={(e)=>renameEvent(event.id,e.target.value)}
                placeholder='название события'/>

                <label>
                    начало:{' '}
                    <input
                    type='date'
                    value = {event.startAt ? timePointToDateString(event.startAt):''}
                    onChange={(e)=>setEventDates(event.id,dateToTimePoint(e.target.value),event.endAt??null)}/>
                </label>
                <label>
                    конец:{' '}
                    <input
                    type='date'
                    value={event.endAt ? timePointToDateString(event.endAt):''}
                    onChange={(e)=>setEventDates(event.id,event.startAt??null, dateToTimePoint(e.target.value))}/>
                </label>
                <button onClick={()=>removeEvent(event.id)}>Удалить</button>
            </div>
        ))}
    </div>
  )
}
