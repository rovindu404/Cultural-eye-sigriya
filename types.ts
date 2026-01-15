
export interface PerformanceAct {
  id: string;
  title: string;
  description: string;
  imageUrl: string;
}

export interface ArtisanMask {
  id: string;
  name: string;
  meaning: string;
  imageUrl: string;
}

export interface Review {
  id: string;
  user: string;
  rating: number;
  comment: string;
  platform: 'TripAdvisor' | 'Google';
}
