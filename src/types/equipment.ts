export type Equipment = {
  id: string;
  name: string;
  visibility?: "LOCAL" | "PENDING" | "GLOBAL";
};

export type EquipmentWrite = {
  name: string;
};
