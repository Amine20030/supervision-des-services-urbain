export type Category = 'road' | 'light' | 'waste' | 'water';
export type Status = 'pending' | 'in_progress' | 'resolved';

export interface Location {
  lat: number;
  lng: number;
  address?: string;
  city?: string;
}

export interface Report {
  id: string;
  title: string;
  description: string;
  category: Category;
  location: Location;
  status: Status;
  imageUrl?: string;
  createdAt: string;
  updatedAt: string;
  userId: string;
  votes: number;
}
