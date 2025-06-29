import { API_CONFIG } from "../api.config";
import type { AuthResponse, LoginCredentials, LoginResponse, UpdateUserRequest } from "../type/Auth";
import type { User } from "../type/User";

export class AuthService {
    // localStorage keys
    private static readonly TOKEN_KEY = 'deepdive_auth_token';
    private static readonly USER_KEY = 'deepdive_current_user';
    private static readonly USERS_DB_KEY = 'deepdive_users_db';

    /**
  * Register a new user
  */
    static async register(credentials: LoginCredentials): Promise<AuthResponse> {
        try {
            const response = await fetch(`${API_CONFIG.BASE_URL}${API_CONFIG.ENDPOINTS.CREATE_USER}`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    username: credentials.username,
                    email: credentials.email,
                    password: "123456789"
                })
            });

            if (response.status === 409) {
                return {
                    success: false,
                    error: 'Username already exists'
                };
            }

            if (!response.ok) {
                const errorText = await response.text();
                return {
                    success: false,
                    error: errorText || 'Registration failed'
                };
            }

            return {
                success: true,
                error: 'Registration successful! Please check your email to verify your account.'
            };
        } catch (error) {
            console.error('Registration failed:', error);
            return {
                success: false,
                error: 'Network error. Please check your connection and try again.'
            };
        }
    }

    /**
      * Mock API: Login user with username and email
      */
    static async login(credentials: LoginCredentials): Promise<LoginResponse> {
        const { username, email } = credentials;

        // Validate input
        if (!username.trim() || !email.trim()) {
            return {
                success: false,
                error: 'Username and email are required'
            };
        }

        try {
            const response = await fetch(`${API_CONFIG.BASE_URL}${API_CONFIG.ENDPOINTS.LOGIN}`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    username,
                    email,
                    password: "123456789"
                })
            });

            if (!response.ok) {
                const errorData = await response.json();
                return {
                    success: false,
                    error: errorData.message || 'Login failed'
                };
            }

            const data = await response.json();

            // Assuming backend returns { user, token }
            const { token, user } = data;

            if(user.email === null) {
                user.email = credentials.email;
            }

            // Save to localStorage
            localStorage.setItem(this.TOKEN_KEY, token);
            localStorage.setItem(this.USER_KEY, JSON.stringify(user));

            return {
                success: true,
                user,
                token
            };
        } catch (error) {
            console.error('Login failed:', error);
            return {
                success: false,
                error: 'Login failed. Please try again.'
            };
        }
    }

    /**
     * Mock API: Validate existing session token
     */
    static async validateToken(): Promise<User | null> {
        // Simulate API delay
        await new Promise(resolve => setTimeout(resolve, 300));

        try {
            const token = localStorage.getItem(this.TOKEN_KEY);
            const userStr = localStorage.getItem(this.USER_KEY);

            if (!token || !userStr) {
                return null;
            }

            // Parse user data
            const user: User = JSON.parse(userStr);

            // Verify user still exists in mock database and sync latest data
            const usersDb = this.getMockUsersDatabase();
            const dbUser = usersDb[user.email];

            if (dbUser) {
                // Update session with latest data from database
                localStorage.setItem(this.USER_KEY, JSON.stringify(dbUser));
                return dbUser;
            }

            return user;
        } catch (error) {
            console.error('Token validation failed:', error);
            this.clearToken();
            return null;
        }
    }

    /**
     * Mock API: Update user data (score, upgrades, etc.)
     */
    static async updateUser(updates: UpdateUserRequest): Promise<{ success: boolean; user?: User; error?: string }> {
        // Simulate API delay
        await new Promise(resolve => setTimeout(resolve, 200));

        try {
            const token = localStorage.getItem(this.TOKEN_KEY);
            const userStr = localStorage.getItem(this.USER_KEY);

            if (!token || !userStr) {
                return { success: false, error: 'No authentication token' };
            }

            const currentUser: User = JSON.parse(userStr);
            const usersDb = this.getMockUsersDatabase();

            // Update user data
            const updatedUser: User = {
                ...currentUser,
                ...updates,
                // Only update high score if it's higher
                score: updates.highScore !== undefined
                    ? Math.max(currentUser.score, updates.highScore)
                    : currentUser.score
            };

            // Save to mock database
            usersDb[currentUser.email] = updatedUser;
            this.saveMockUsersDatabase(usersDb);

            // Update current session
            localStorage.setItem(this.USER_KEY, JSON.stringify(updatedUser));

            return {
                success: true,
                user: updatedUser
            };
        } catch (error) {
            console.error('User update failed:', error);
            return {
                success: false,
                error: 'Update failed. Please try again.'
            };
        }
    }

    /**
     * Mock API: Buy upgrade for user
     */
    static async buyUpgrade(upgradeId: string, amount: number): Promise<{ success: boolean; user?: User; error?: string }> {
        // Simulate API delay
        await new Promise(resolve => setTimeout(resolve, 400));

        try {
            const token = localStorage.getItem(this.TOKEN_KEY);
            const userStr = localStorage.getItem(this.USER_KEY);

            if (!token || !userStr) {
                return { success: false, error: 'No authentication token' };
            }

            const currentUser: User = JSON.parse(userStr);
            const upgrade = currentUser.items.find(u => u.id === upgradeId);

            if (!upgrade) {
                return { success: false, error: 'Upgrade not found' };
            }

            // Calculate total cost
            let totalCost = 0;
            for (let i = 0; i < amount; i++) {
                const levelCost = upgrade.baseCost * Math.pow(1.5, upgrade.level + i);
                totalCost += levelCost;
            }
            totalCost = Math.floor(totalCost);

            // Check if user can afford it
            if (currentUser.score < totalCost) {
                return { success: false, error: 'Insufficient funds' };
            }

            // Update user data
            const updatedUser: User = {
                ...currentUser,
                score: currentUser.score - totalCost,
                items: currentUser.items.map(u =>
                    u.id === upgradeId
                        ? { ...u, level: u.level + amount }
                        : u
                )
            };

            // Save to mock database
            const usersDb = this.getMockUsersDatabase();
            usersDb[currentUser.email] = updatedUser;
            this.saveMockUsersDatabase(usersDb);

            // Update current session
            localStorage.setItem(this.USER_KEY, JSON.stringify(updatedUser));

            return {
                success: true,
                user: updatedUser
            };
        } catch (error) {
            console.error('Upgrade purchase failed:', error);
            return {
                success: false,
                error: 'Purchase failed. Please try again.'
            };
        }
    }

    /**
     * Logout current user
     */
    static logout(): void {
        this.clearToken();
        // In real implementation, this would call the backend logout endpoint
        console.log('User logged out (mock)');
    }

    /**
     * Get current auth token
     */
    static getToken(): string | null {
        return localStorage.getItem(this.TOKEN_KEY);
    }

    /**
     * Clear auth token
     */
    static clearToken(): void {
        localStorage.removeItem(this.TOKEN_KEY);
        localStorage.removeItem(this.USER_KEY);
    }

    /**
     * Check if user is logged in
     */
    static isLoggedIn(): boolean {
        return !!localStorage.getItem(this.TOKEN_KEY);
    }

    // ===============================================
    // PRIVATE HELPER METHODS FOR MOCK API
    // ===============================================

    /**
     * Generate mock authentication token
     */
    private static generateToken(): string {
        return `mock_token_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    }

    /**
     * Get mock users database from localStorage
     */
    private static getMockUsersDatabase(): Record<string, User> {
        try {
            const dbStr = localStorage.getItem(this.USERS_DB_KEY);
            return dbStr ? JSON.parse(dbStr) : {};
        } catch (error) {
            console.error('Failed to load mock users database:', error);
            return {};
        }
    }

    /**
     * Save mock users database to localStorage
     */
    private static saveMockUsersDatabase(usersDb: Record<string, User>): void {
        try {
            localStorage.setItem(this.USERS_DB_KEY, JSON.stringify(usersDb));
        } catch (error) {
            console.error('Failed to save mock users database:', error);
        }
    }

    // ===============================================
    // UTILITY METHODS (for debugging/admin)
    // ===============================================

    /**
     * Get all users (for debugging)
     */
    static getAllUsers(): User[] {
        const usersDb = this.getMockUsersDatabase();
        return Object.values(usersDb);
    }

    /**
     * Clear all authentication data
     */
    static clearAllData(): void {
        localStorage.removeItem(this.TOKEN_KEY);
        localStorage.removeItem(this.USER_KEY);
        localStorage.removeItem(this.USERS_DB_KEY);
        console.log('All mock data cleared');
    }

    /**
     * Get storage usage statistics
     */
    static getStorageStats(): { userCount: number; currentUser: string | null } {
        const users = this.getAllUsers();
        const currentUserStr = localStorage.getItem(this.USER_KEY);
        const currentUser = currentUserStr ? JSON.parse(currentUserStr) : null;

        return {
            userCount: users.length,
            currentUser: currentUser?.username || null
        };
    }

    /**
     * Add development helpers
     */
    static addMockMoney(amount: number): boolean {
        try {
            const userStr = localStorage.getItem(this.USER_KEY);
            if (!userStr) return false;

            const user: User = JSON.parse(userStr);
            user.score += amount;

            // Update session and database
            localStorage.setItem(this.USER_KEY, JSON.stringify(user));
            const usersDb = this.getMockUsersDatabase();
            usersDb[user.email] = user;
            this.saveMockUsersDatabase(usersDb);

            console.log(`Added ${amount} money to ${user.name}`);
            return true;
        } catch (error) {
            console.error('Failed to add mock money:', error);
            return false;
        }
    }
}