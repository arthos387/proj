import { useProjectStore } from "../store/projectStore";
import type { Workspace } from "../domain/workspace/workspace";
import type { StorageAdapter } from "./storageAdapter";

const DELAY_MS = 500;

export function initPersistence(adapter: StorageAdapter): void {
  const saved = adapter.load();
  if (saved) {
    useProjectStore.setState({ workspace: saved });
  }

  let timer: ReturnType<typeof setTimeout> | undefined;

  useProjectStore.subscribe(state => {
    clearTimeout(timer);
    timer = setTimeout(() => adapter.save(state.workspace), DELAY_MS);
  });
}