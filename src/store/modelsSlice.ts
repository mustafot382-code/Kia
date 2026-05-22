import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { CarModel, Complectation } from "./types";

type ModelsState = {
  items: CarModel[];
};

const initialState: ModelsState = {
  items: [],
};

export type NewModelPayload = {
  name: string;
  price: string;
  image: string;
  slug: string;
  complectations: Complectation[];
};

const modelsSlice = createSlice({
  name: "models",
  initialState,
  reducers: {
    addModel: (state, action: PayloadAction<NewModelPayload>) => {
      const id =
        state.items.length > 0
          ? Math.max(...state.items.map((m) => m.id)) + 1
          : 1;
      state.items.push({ id, ...action.payload });
    },
    removeModel: (state, action: PayloadAction<number>) => {
      state.items = state.items.filter((m) => m.id !== action.payload);
    },
    setModels: (state, action: PayloadAction<CarModel[]>) => {
      state.items = action.payload;
    },
  },
});

export const { addModel, removeModel, setModels } = modelsSlice.actions;
export default modelsSlice.reducer;
