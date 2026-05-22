import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { HeaderState } from "./types";

const initialState: HeaderState = {
  title: "KIA K3",
  videoUrl: "",
};

const headerSlice = createSlice({
  name: "header",
  initialState,
  reducers: {
    updateHeader: (state, action: PayloadAction<Partial<HeaderState>>) => {
      if (action.payload.title !== undefined) state.title = action.payload.title;
      if (action.payload.videoUrl !== undefined)
        state.videoUrl = action.payload.videoUrl;
    },
  },
});

export const { updateHeader } = headerSlice.actions;
export default headerSlice.reducer;
