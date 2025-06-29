import { useRef, useEffect } from "react";
import { useAuth } from "../context/AuthContextType";
import { GameService } from "../service/gameService";

export const useScoreSync = (score: number) => {
    const { user } = useAuth();
    const lastSyncedScore = useRef<number>(0);

    useEffect(() => {
        if (!user?.name || score === lastSyncedScore.current) return;

        const syncScore = async () => {
            try {
                await GameService.updateScore(user.name, score);
                lastSyncedScore.current = score;

            } catch (error) {
                console.error('Score sync failed:', error);
            }
        };

        const timeoutId = setTimeout(syncScore, 500); // Debounce 1 seconds
        return () => clearTimeout(timeoutId);
    }, [score]);
};