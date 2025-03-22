import { create } from 'zustand';

interface EventFormState {
  title: string;
  description: string;
  date: string;
  time: string;
  location: string;
  setTitle: (title: string) => void;
  setDescription: (desc: string) => void;
  setDate: (date: string) => void;
  setTime: (time: string) => void;
  setLocation: (location: string) => void;
  reset: () => void;
}

export const useEventStore = create<EventFormState>((set) => ({
  title: '',
  description: '',
  date: '',
  time: '',
  location: '',
  setTitle: (title) => set({ title }),
  setDescription: (desc) => set({ description: desc }),
  setDate: (date) => set({ date }),
  setTime: (time) => set({ time }),
  setLocation: (location) => set({ location }),
  reset: () => set({ title: '', description: '', date: '', time: '', location: '' }),
}));
