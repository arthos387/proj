import { useProjectStore } from '../store/projectStore';
import EventPanel from './EventPanel';
import { SceneRow } from './SceneRow';
import WarningsPanel from './WarningsPanel';

export default function ProjectView() {
  const project = useProjectStore(
    s => s.workspace.tabs[s.workspace.activeId].project,
  );
  const { addChapter, addScene, removeChapter, removeScene } = useProjectStore();

  const chapters = Object.values(project.chapters).sort(
    (a, b) => a.order - b.order,
  );
  const scenesOf = (chapterId: string) =>
    Object.values(project.scenes)
      .filter(s => s.chapterId === chapterId)
      .sort((a, b) => a.order - b.order);
  const orphanScenes = Object.values(project.scenes)
    .filter(s => s.chapterId === null)
    .sort((a, b) => a.order - b.order);


  return (
    <div>
      <EventPanel/>
      <WarningsPanel/>
      <button onClick={() => addChapter('Новая глава')}>+ Глава</button>

      {chapters.length === 0 && <p>В проекте пока нет глав.</p>}

      {chapters.map(chapter => (
        <section key={chapter.id}>
          <h2>
            {chapter.title}{' '}
            <button onClick={() => removeChapter(chapter.id, 'detach')}>
              Удалить главу, сцены оставить
            </button>
            <button onClick={() => removeChapter(chapter.id, 'delete')}>
              Удалить вместе со сценами
            </button>
          </h2>
          <button onClick={() => addScene('Новая сцена', chapter.id)}>
            + Сцена
          </button>
          <ul>
            {scenesOf(chapter.id).map(scene => (
              <SceneRow key={scene.id} scene={scene}/>
            ))}
          </ul>
        </section>
      ))}

      {orphanScenes.length > 0 && (
        <section>
          <h2>Без главы</h2>
          <ul>
            {orphanScenes.map(scene => (
              <SceneRow key={scene.id} scene={scene}/>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}