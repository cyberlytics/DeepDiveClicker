import type { Upgrade, User } from "./User";

export interface LoginCredentials {
  username: string;
  email: string;
}

export interface AuthResponse {
  success: boolean;
  user?: User;
  token?: string;
  error?: string;
}

export interface LoginResponse {
  success: boolean;
  user?: User;
  token?: string;
  error?: string;
}

export interface UpdateUserRequest {
  highScore?: number;
  currentScore?: number;
  upgrades?: Upgrade[];
}

export interface AuthContextType {
  user: User | null;
  register: (username: string, email: string) => Promise<boolean>;
  login: (username: string, email: string) => Promise<boolean>;
  logout: () => void;
  updateHighScore: (score: number) => Promise<void>;
  updateCurrentScore: (score: number) => Promise<void>;
  updateUpgrades: (upgrades: Upgrade[]) => Promise<void>;
  buyUpgrade: (upgradeId: string, amount: number) => Promise<boolean>;
  isLoading: boolean;
  error: string | null;
  clearError: () => void;
}