import type { ID, Projectstate } from '../model/types';

export interface Tab {
  id: ID;
  name: string;
  project: Projectstate;
}

export interface Workspace {
  tabs: Record<ID, Tab>;
  order: ID[];
  activeId: ID;
}

const emptyProject = (): Projectstate => ({
  chapters: {},
  scenes: {},
  events: {},
  sceneEvents: [],
  suppressions: [],
});
export function createWorkspace(): Workspace {
  const id = crypto.randomUUID();
  return {
    tabs: { [id]: { id, name: 'Проект 1', project: emptyProject() } },
    order: [id],
    activeId: id,
  };
}

export function addTab(
  ws: Workspace,
  name: string,
  project: Projectstate = emptyProject(),
): Workspace {
  const id = crypto.randomUUID();
  return {
    tabs: { ...ws.tabs, [id]: { id, name, project } },
    order: [...ws.order, id],
    activeId: id,
  };
}

export function closeTab(ws: Workspace, id: ID): Workspace {
  if (!ws.tabs[id]) return ws;
  if (ws.order.length === 1) return ws;

  const index = ws.order.indexOf(id);
  const tabs = { ...ws.tabs };
  delete tabs[id];
  const order = ws.order.filter(x => x !== id);

  const activeId =
    ws.activeId === id ? order[Math.max(0, index - 1)] : ws.activeId;

  return { tabs, order, activeId };
}

export function setActive(ws: Workspace, id: ID): Workspace {
  return ws.tabs[id] ? { ...ws, activeId: id } : ws;
}

export function renameTab(ws: Workspace, id: ID, name: string): Workspace {
  const tab = ws.tabs[id];
  if (!tab) return ws;
  return { ...ws, tabs: { ...ws.tabs, [id]: { ...tab, name } } };
}
export function updateActive(
  ws: Workspace,
  fn: (project: Projectstate) => Projectstate,
): Workspace {
  const tab = ws.tabs[ws.activeId];
  const next = fn(tab.project);
  if (next === tab.project) return ws;
  return { ...ws, tabs: { ...ws.tabs, [tab.id]: { ...tab, project: next } } };
}