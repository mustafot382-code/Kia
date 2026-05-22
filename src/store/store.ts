import { configureStore } from "@reduxjs/toolkit";
import headerReducer from "./headerSlice";
import modelsReducer from "./modelsSlice";
import testDriveReducer from "./testDriveSlice";
import { loadPersistedState, subscribePersist } from "./persist";
import type { RootState } from "./storeTypes";

function buildPreloadedState(): RootState | undefined {
  const p = loadPersistedState();
  if (!p) return undefined;

  return {
    header: {
      title: "KIA K3",
      videoUrl: "",
      ...p.header,
    },
    models: {
      items: p.models?.items ?? [],
    },
    testDrive: {
      users: p.testDrive?.users ?? [],
    },
  };
}

const preloadedState = buildPreloadedState();

const store = configureStore({
  reducer: {
    header: headerReducer,
    models: modelsReducer,
    testDrive: testDriveReducer,
  },
  ...(preloadedState && { preloadedState }),
});

subscribePersist(store);

export default store;

export type { RootState } from "./storeTypes";
export type AppDispatch = typeof store.dispatch;
