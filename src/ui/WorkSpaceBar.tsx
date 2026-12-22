import { useProjectStore } from '../store/projectStore';
import { importProject, ExportProject } from '../storage/importExport';

export default function WorkspaceBar() {
  const workspace = useProjectStore(s => s.workspace);
  const { openTab, newTab, importAsTab, closeTabById, renameTabById } =
    useProjectStore();

  const activeTab = workspace.tabs[workspace.activeId];

  async function handleFile(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;

    const result = await importProject(file);
    e.target.value = '';

    if (!result.ok) {
      alert(result.error);
      return;
    }
    if (result.issues.length > 0) {
      const go = confirm(
        `Найдены проблемы:\n${result.issues.join('\n')}\n\nИмпортировать всё равно?`,
      );
      if (!go) return;
    }
    importAsTab(file.name.replace(/\.json$/i, ''), result.project);
  }

  return (
    <nav>
      {workspace.order.map(id => {
        const tab = workspace.tabs[id];
        return (
          <span
            key={id}
            style={{ fontWeight: id === workspace.activeId ? 'bold' : 'normal' }}
          >
            <button
              onClick={() => openTab(id)}
              onDoubleClick={() => {
                const name = prompt('Название проекта:', tab.name);
                if (name?.trim()) renameTabById(id, name.trim());
              }}
            >
              {tab.name}
            </button>
            {workspace.order.length > 1 && (
              <button
                onClick={() =>
                  confirm(`Закрыть "${tab.name}"?`) && closeTabById(id)
                }
              >
                x
              </button>
            )}
          </span>
        );
      })}
      <button onClick={() => newTab()}>+</button>{' '}

      <input type="file" accept=".json" onChange={handleFile} />
      <button onClick={() => ExportProject(activeTab.project, activeTab.name)}>
        Экспорт
      </button>
    </nav>
  );
}