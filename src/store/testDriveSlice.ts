import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { TestDriveUser } from "./types";

type TestDriveState = {
  users: TestDriveUser[];
};

const initialState: TestDriveState = {
  users: [],
};

export type NewTestDrivePayload = Omit<TestDriveUser, "id">;

const testDriveSlice = createSlice({
  name: "testDrive",
  initialState,
  reducers: {
    addUser: (state, action: PayloadAction<NewTestDrivePayload>) => {
      state.users.unshift({
        ...action.payload,
        id: `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`,
      });
    },
    removeUser: (state, action: PayloadAction<string>) => {
      state.users = state.users.filter((u) => u.id !== action.payload);
    },
  },
});

export const { addUser, removeUser } = testDriveSlice.actions;
export default testDriveSlice.reducer;
