import { useState, useCallback, useEffect } from "react";
import { useAuth } from "../context/AuthContextType";
import { GameService } from "../service/gameService";

export const useGameData = () => {
  const { user } = useAuth();
  const [shopContent, setShopContent] = useState({
    availableItems: [],
    purchasedItems: [],
    currentScore: user?.score
  });
  const [loading, setLoading] = useState(false);

  const fetchShopData = useCallback(async () => {
    if (!user?.name) return;
    
    // setLoading(true);
    try {
      const data = await GameService.getShopData(user.name);
      setShopContent(data);
    } catch (error) {
      console.error('Failed to fetch shop data:', error);
    } finally {
      // setLoading(false);
    }
  }, [user?.name]);

  const buyItem = useCallback(async (itemName: string) => {
    if (!user?.name) return false;

    try {
      const response = await GameService.purchaseItem(user.name, itemName);
      if (response.ok) {
        await fetchShopData();
        return true;
      }
    } catch (error) {
      console.error('Purchase failed:', error);
      throw error;
    }
  }, [user?.score, fetchShopData]);

  useEffect(() => {
    fetchShopData();
  }, [fetchShopData]);

  return { shopContent, loading, fetchShopData, buyItem };
};