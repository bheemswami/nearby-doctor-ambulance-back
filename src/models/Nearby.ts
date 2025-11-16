export interface NearbyBase {
  id: number;
  description?: string | null;
  location?: string | null;
  image?: string | null;
  latitude: number;
  longitude: number;
  distanceKm: number;
}

export interface NearbyDoctor extends NearbyBase {
  type: "doctor";
  name: string;
  specialization?: string | null;
  experience?: number | null;
}

export interface NearbyAmbulance extends NearbyBase {
  type: "ambulance";
  title: string;
  vehicle_number?: string | null;
  driver_name?: string | null;
}

export type NearbyResult = NearbyDoctor | NearbyAmbulance;
