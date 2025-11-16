import db from "@src/common/db";
import { Doctor } from "@src/models/Doctor";

const TABLE = "doctors";

export const countDoctors = async () => {
  const result = await db.count(TABLE);
  return result ?? 0;
};

export const getNearbyDoctors = async (lat: number, lng: number, radius: number) => {
  return db.getNearbyCount(TABLE, lat, lng, radius);
};

export const getDoctors = async (page: number, limit: number) => {
  return db.getWithPagination<Doctor>(TABLE, page, limit);
};

export const getDoctor = async (id: number) => {
  const doctor = db.findById<Doctor>(TABLE, id);
  return doctor;
};

export const createDoctor = async (body: Doctor) => {
  const id = db.insert(TABLE, body);
  return getDoctor(id);
};

export const updateDoctor = async (id: number, body: Partial<Doctor>) => {
  db.update(TABLE, id, body);
  return getDoctor(id);
};

export const deleteDoctor = async (id: number) => {
  const ok = db.remove(TABLE, id);
  if (!ok) throw new Error("Doctor not found");
  return true;
};
