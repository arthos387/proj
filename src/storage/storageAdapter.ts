import type { Workspace } from '../domain/workspace/workspace';

export interface StorageAdapter {
  load(): Workspace | null;
  save(workspace: Workspace): void;
}
