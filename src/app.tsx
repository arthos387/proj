import React from 'react';
import WorkspaceBar from './ui/WorkSpaceBar';
import ProjectView from './ui/ProjectView';
import { useProjectStore } from './store/projectStore';

export default function App() {
  const activeId = useProjectStore(s => s.workspace.activeId);

  return (
    <div>
      <h1>Проверка сюжета</h1>
      <WorkspaceBar />
      <ProjectView key={activeId} />
    </div>
  );
}