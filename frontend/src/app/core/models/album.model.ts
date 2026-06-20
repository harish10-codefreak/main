export interface Album {
  id: number;
  title: string;
  description: string;
  coverPhoto?: string;
  photos?: Photo[];
  userId: number;
  createdAt: string;
  updatedAt: string;
}

export interface Photo {
  id: number;
  url: string;
  title: string;
  caption?: string;
  createdAt: string;
  updatedAt: string;
  albumId: number;
} 