import db from "@src/common/db";
import { Ambulance } from "@src/models/Ambulance";

const TABLE = "ambulances";

export const countAmbulances = async () => {
  const result = await db.count(TABLE);
  return result ?? 0;
};

export const getNearbyAmbulances = async (lat: number, lng: number, radius: number) => {
  return db.getNearbyCount(TABLE, lat, lng, radius);
};

export const getAmbulances = async (page: number, limit: number) => {
  return db.getWithPagination<Ambulance>(TABLE, page, limit);
};

export const getAmbulance = async (id: number) => {
  const res = db.findById<Ambulance>(TABLE, id);
  return res;
};

export const createAmbulance = async (body: Ambulance) => {
  const id = db.insert(TABLE, body);
  return getAmbulance(id);
};

export const updateAmbulance = async (id: number, body: Partial<Ambulance>) => {
  db.update(TABLE, id, body);
  return getAmbulance(id);
};

export const deleteAmbulance = async (id: number) => {
  const ok = db.remove(TABLE, id);
  if (!ok) throw new Error("Ambulance not found");
  return true;
};
