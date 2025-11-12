// useUserStore.js
import { create } from 'zustand';

const useUserStore = create((set) => ({
  userCollectionName: '',
  setuserCollectionName: (collectionName) => set({ userCollectionName: collectionName }),
}));

export default useUserStore;
