export interface Doctor {
  id?: number;
  name: string;
  description?: string | null;
  image?: string | null;
  location?: string | null;
  latitude: number;
  longitude: number;
  specialization?: string | null;
  experience?: number | null;
  created_at?: string;
  updated_at?: string;
}
