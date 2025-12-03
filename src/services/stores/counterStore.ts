import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

interface ICounterStore {
  counter: number;
  increment: () => void;
}

export const useCounterStore = create<ICounterStore>((set) => ({
  counter: 0,
  increment: () =>
    set((state: ICounterStore) => ({ counter: state.counter + 1 })),
}));

// dans composant qui appelle store
// const {counter, increment} = useCounteStore()

// --------- avec LocalStorage :

export const useCounterStorageStore = create()(
  persist((set) => ({
    counter: 0,
    increment: () =>  set((state : ICounterStore) => ({ counter: state.counter + 1 })),
  }),
  {
    name: "counter",
    storage : createJSONStorage(() => localStorage),
  }
)
);
