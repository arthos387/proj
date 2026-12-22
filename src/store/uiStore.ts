import { create } from 'zustand';

interface UiStore {
  selectedSceneId: string | null;
  selectScene: (id: string | null) => void;
}

export const useUiStore = create<UiStore>(set => ({
  selectedSceneId: null,
  selectScene: id => set({ selectedSceneId: id }),
}));