export interface Upgrade {
  id: string;
  name: string;
  level: number;
  baseCost: number;
}

export interface User {
  id: string;
  username: string;
  email: string;
  highScore: number;
  currentScore: number;
  upgrades: Upgrade[];
  createdAt: string;
  lastLoginAt: string;
}