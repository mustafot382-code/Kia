import type { HeaderState, CarModel, TestDriveUser } from "./types";

export type RootState = {
  header: HeaderState;
  models: { items: CarModel[] };
  testDrive: { users: TestDriveUser[] };
};
