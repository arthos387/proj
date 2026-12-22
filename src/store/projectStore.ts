import { create } from 'zustand';
import type { ID, Projectstate } from '../domain/model/types';
import { createChapter } from '../domain/operations/createChapter';
import { createScene } from '../domain/operations/createScene';
import { deleteChapter, type SceneAction } from '../domain/operations/delChapter';
import { deleteScene } from '../domain/operations/deleteScene';
import { updateScene } from '../domain/operations/updateScene';
import { moveScene } from '../domain/operations/moveScene';
import { SceneEventRelation } from '../domain/model/types';
import { TimePoint } from '../domain/model/types';
import { createEvent } from '../domain/operations/createEvent';
import { updateEvent } from '../domain/operations/updateEvent';
import { deleteEvent } from '../domain/operations/deleteEvent';
import { linkSceneEvent, unlinkSceneEvent } from '../domain/operations/linkSceneEvents';

import {
  createWorkspace,
  addTab,
  closeTab,
  setActive,
  renameTab,
  updateActive,
  type Workspace,
} from '../domain/workspace/workspace';
import { addSuppresions, removeSuppression } from '../domain/operations/suppressions';

interface ProjectStore {
  workspace: Workspace;

  addChapter: (title: string) => void;
  addScene: (title: string, chapterId: ID | null) => void;
  removeChapter: (id: ID, scenes?: SceneAction) => void;
  removeScene: (id: ID) => void;
  renameScene: (id: ID, title: string) => void;
  placeScene: (id: ID, chapterId: ID | null, order: number) => void;
  setSceneDate: (id: ID, startAt: TimePoint | null) => void;
  

  openTab: (id: ID) => void;
  newTab: (name?: string) => void;
  importAsTab: (name: string, project: Projectstate) => void;
  closeTabById: (id: ID) => void;
  renameTabById: (id: ID, name: string) => void;

  addEvent: (name: string) => void;
  renameEvent: (id: ID, name: string) => void;
  setEventDates: (id: ID, startAt: TimePoint | null, endAt: TimePoint | null) => void;
  removeEvent: (id: ID) => void;
  linkEvent: (sceneId: ID, eventId: ID, relation?: SceneEventRelation) => void;
  unlinkEvent: (sceneId: ID, eventId: ID) => void;

  suppressWarning:(fingerprint:string,ruleId:string,comment:string)=>void;
  restoreWarning:(id:ID)=>void;

}


export const useProjectStore = create<ProjectStore>(set => ({
  workspace: createWorkspace(),

addChapter: title =>
    set(s => ({
      workspace: updateActive(s.workspace, p => createChapter(p, { title })),
    })),
addScene: (title, chapterId) =>
  set(s => ({
    workspace: updateActive(s.workspace, p =>
      createScene(p, { title, chapterId }),
    ),
  })),

removeChapter: (id, scenes = 'detach') =>
  set(s => ({
    workspace: updateActive(s.workspace, p =>
      deleteChapter(p, id, { scenes }),
    ),
  })),

removeScene: id =>
  set(s => ({
    workspace: updateActive(s.workspace, p => deleteScene(p, id)),
  })),

renameScene: (id, title) =>
  set(s => ({
    workspace: updateActive(s.workspace, p => updateScene(p, id, { title })),
  })),

placeScene: (id, chapterId, order) =>
  set(s => ({
    workspace: updateActive(s.workspace, p =>
      moveScene(p, id, chapterId, order),
    ),
  })),

setSceneDate: (id, startAt) =>
  set(s => ({
    workspace: updateActive(s.workspace, p => updateScene(p, id, { startAt })),
  })),
 

  openTab: id => set(s => ({ workspace: setActive(s.workspace, id) })),
  newTab: name =>
    set(s => ({
      workspace: addTab(s.workspace, name ?? `Проект ${s.workspace.order.length + 1}`),
    })),
  importAsTab: (name, project) =>
    set(s => ({ workspace: addTab(s.workspace, name, project) })),
  closeTabById: id => set(s => ({ workspace: closeTab(s.workspace, id) })),
  renameTabById: (id, name) =>
    set(s => ({ workspace: renameTab(s.workspace, id, name) })),
  addEvent: name =>
  set(s => ({ workspace: updateActive(s.workspace, p => createEvent(p, { name })) })),
renameEvent: (id, name) =>
  set(s => ({ workspace: updateActive(s.workspace, p => updateEvent(p, id, { name })) })),
setEventDates: (id, startAt, endAt) =>
  set(s => ({ workspace: updateActive(s.workspace, p => updateEvent(p, id, { startAt, endAt })) })),
removeEvent: id =>
  set(s => ({ workspace: updateActive(s.workspace, p => deleteEvent(p, id)) })),
linkEvent: (sceneId, eventId, relation) =>
  set(s => ({ workspace: updateActive(s.workspace, p => linkSceneEvent(p, sceneId, eventId, relation)) })),
unlinkEvent: (sceneId, eventId) =>
  set(s => ({ workspace: updateActive(s.workspace, p => unlinkSceneEvent(p, sceneId, eventId)) })),

suppressWarning:(fingerprint,ruleId,comment)=>
  set(s=>({
    workspace:updateActive(s.workspace,p=> addSuppresions(p,{fingerprint,ruleId,comment}),)
  })),
restoreWarning:(id)=>
  set(s=>({
    workspace: updateActive(s.workspace,p=> removeSuppression(p,id))
  })
    
  )


}));