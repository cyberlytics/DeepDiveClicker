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
        const shopData = await fetchShopData();
        console.log(shopData);
        return true;
      } else if (response.status === 401) {
        console.warn('Unauthorized:', response.data);
        return false;
      } else if (response.status === 400) {
        console.warn('Bad request:', response.data);
        return false;
      } else {
        console.warn('Unhandled status:', response.status, response.data);
        return false;
      }
    } catch (error) {
      console.error('Error during purchase:', error);
      return false;
    }
  }, [user?.score, fetchShopData]);

  useEffect(() => {
    fetchShopData();
  }, [fetchShopData]);

  return { shopContent, loading, fetchShopData, buyItem };
};