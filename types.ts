export enum Screen {
  HOME = 'HOME',
  BUDDY = 'BUDDY',
  FOOD = 'FOOD'
}

export interface Venue {
  id: string;
  name: string;
  description: string;
  tags: string[];
  imageUrl: string;
  rating: number;
}

export interface Buddy {
  id: string;
  name: string;
  role: string;
  description: string;
  imageUrl: string;
  verified: boolean;
}

export interface Mood {
  title: string;
  subtitle: string;
  weather: string;
  suggestion: string;
}
