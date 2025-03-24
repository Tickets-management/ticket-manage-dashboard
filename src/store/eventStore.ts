import { create } from 'zustand';
import { DataProvider } from 'react-admin';

interface EventFormState {
  title: string;
  description: string;
  date: string;
  time: string;
  location: string;
  status: string;
  statuses: { [key: number]: string }; // Status par eventId
  image: string;
  setTitle: (title: string) => void;
  setDescription: (desc: string) => void;
  setDate: (date: string) => void;
  setTime: (time: string) => void;
  setLocation: (location: string) => void;
  setStatus: (status: string) => void;
  updateStatus: (eventId: number, newStatus: string, dataProvider: DataProvider) => Promise<void>;
  setImage: (image: string) => void
  reset: () => void;
}

export const useEventStore = create<EventFormState>((set, get) => ({
  title: '',
  description: '',
  date: '',
  time: '',
  location: '',
  status: '',
  statuses: {},
  image: '',

  setTitle: (title) => set({ title }),
  setDescription: (desc) => set({ description: desc }),
  setDate: (date) => set({ date }),
  setTime: (time) => set({ time }),
  setLocation: (location) => set({ location }),
  setStatus: (status) => set({ status }),
  

  updateStatus: async (eventId, newStatus, dataProvider) => {
    try {
      console.log(`🔄 Tentative de mise à jour : eventId=${eventId}, newStatus=${newStatus}`);
  
      await dataProvider.update('events', {
        id: eventId,
        data: { status: newStatus }, 
        previousData: {}, // Ajout obligatoire pour react-admin
      });
  
      set((state) => ({
        statuses: { ...state.statuses, [eventId]: newStatus },
      }));
  
      console.log(`✅ Mise à jour réussie pour eventId=${eventId}, status=${newStatus}`);
    } catch (error) {
      console.error("❌ Erreur lors de la mise à jour du statut :", error);
      alert("Erreur lors de la mise à jour du statut !");
    }
  },
  setImage: (image) => set({image}),

  reset: () => set({ title: '', description: '', date: '', time: '', location: '', status: '', image: ''}),
}));
