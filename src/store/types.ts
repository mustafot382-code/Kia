export type HeaderState = {
  title: string;
  videoUrl: string;
};

export type Complectation = {
  name: string;
  title: string;
  price: string;
};

export type CarModel = {
  id: number;
  name: string;
  price: string;
  image: string;
  slug: string;
  complectations: Complectation[];
};

export type TestDriveUser = {
  id: string;
  name: string;
  phone: string;
  model: string;
  comment: string;
};

export type PersistedRootState = {
  header: HeaderState;
  models: { items: CarModel[] };
  testDrive: { users: TestDriveUser[] };
};
