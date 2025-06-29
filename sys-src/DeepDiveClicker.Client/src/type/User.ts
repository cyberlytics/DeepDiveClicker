export interface Upgrade {
  id: string;
  name: string;
  price: number;
  level: number;
  baseCost: number;
}

export interface User {
  id: string;
  name: string;
  email: string;
  score: number;
  items: Upgrade[];
}