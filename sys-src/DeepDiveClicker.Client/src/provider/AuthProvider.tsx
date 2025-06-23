import { useEffect, useState, type ReactNode } from "react";
import { AuthService } from "../service/authService";
import type { Upgrade, User } from "../type/User";
import { AuthContext } from "../context/AuthContextType";

interface AuthProviderProps {
    children: ReactNode;
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
    const [user, setUser] = useState<User | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    // Check for existing session on mount
    useEffect(() => {
        const initializeAuth = async () => {
            try {
                setIsLoading(true);
                const userData = await AuthService.validateToken();
                setUser(userData);
            } catch (err) {
                console.error('Auth initialization failed:', err);
                setError('Failed to restore session');
            } finally {
                setIsLoading(false);
            }
        };

        initializeAuth();
    }, []);

    const register = async (username: string, email: string): Promise<boolean> => {
        try {
            setError(null);
            setIsLoading(true);

            const result = await AuthService.register({ username, email });

            if (result.success && result.user) {
                setUser(result.user);
                return true;
            } else {
                setError(result.error || 'Registration failed');
                return false;
            }
        } catch (err) {
            console.error('Registration error:', err);
            setError('Registration failed');
            return false;
        } finally {
            setIsLoading(false);
        }
    };

    const login = async (username: string, email: string): Promise<boolean> => {
        try {
            setError(null);
            setIsLoading(true);

            const result = await AuthService.login({ username, email });

            if (result.success && result.user) {
                setUser(result.user);
                return true;
            } else {
                setError(result.error || 'Login failed');
                return false;
            }
        } catch (err) {
            setError('An unexpected error occurred');
            return false;
        } finally {
            setIsLoading(false);
        }
    };

    const logout = () => {
        AuthService.logout();
        setUser(null);
        setError(null);
    };

    const updateHighScore = async (score: number): Promise<void> => {
        if (!user || score <= user.highScore) return;

        try {
            const result = await AuthService.updateUser({ highScore: score });
            if (result.success && result.user) {
                setUser(result.user);
            } else {
                console.error('Failed to update high score:', result.error);
            }
        } catch (error) {
            console.error('High score update error:', error);
        }
    };

    const updateCurrentScore = async (score: number): Promise<void> => {
        if (!user) return;

        try {
            // Update local state immediately for better UX
            setUser(prev => prev ? { ...prev, currentScore: score } : null);

            // Sync with backend
            const result = await AuthService.updateUser({ currentScore: score });
            if (result.success && result.user) {
                setUser(result.user);
            }
        } catch (error) {
            console.error('Score update error:', error);
        }
    };

    const updateUpgrades = async (upgrades: Upgrade[]): Promise<void> => {
        if (!user) return;

        try {
            const result = await AuthService.updateUser({ upgrades });
            if (result.success && result.user) {
                setUser(result.user);
            } else {
                console.error('Failed to update upgrades:', result.error);
            }
        } catch (error) {
            console.error('Upgrades update error:', error);
        }
    };

    const buyUpgrade = async (upgradeId: string, amount: number): Promise<boolean> => {
        if (!user) return false;

        try {
            const result = await AuthService.buyUpgrade(upgradeId, amount);
            if (result.success && result.user) {
                setUser(result.user);
                return true;
            } else {
                setError(result.error || 'Purchase failed');
                return false;
            }
        } catch (error) {
            console.error('Purchase error:', error);
            setError('Purchase failed');
            return false;
        }
    };

    const clearError = () => {
        setError(null);
    };

    const contextValue = {
        user,
        register,
        login,
        logout,
        updateHighScore,
        updateCurrentScore,
        updateUpgrades,
        buyUpgrade,
        isLoading,
        error,
        clearError
    };

    return (
        <AuthContext.Provider value={contextValue}>
            {children}
        </AuthContext.Provider>
    );
};
