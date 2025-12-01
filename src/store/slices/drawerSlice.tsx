import {create} from 'zustand';

interface DrawerState {
  isDrawerOpen: boolean;
  setIsDrawerOpen: (open: boolean) => void;
}

export const useDrawerStore = create<DrawerState>((set, get) => ({
  isDrawerOpen: false,
  setIsDrawerOpen: open => set({isDrawerOpen: open}),
}));
