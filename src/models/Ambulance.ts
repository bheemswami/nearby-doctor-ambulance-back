export interface Ambulance {
  id?: number;
  title: string;
  description?: string | null;
  image?: string | null;
  location?: string | null;
  latitude: number;
  longitude: number;
  vehicle_number?: string | null;
  driver_name?: string | null;
  created_at?: string;
  updated_at?: string;
}
