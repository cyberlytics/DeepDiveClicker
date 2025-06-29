import { ApiService } from './apiService';
import { API_CONFIG } from '../api.config';

export class GameService {
  // Fetch shop data
  static async getShopData(username: string) {
    return ApiService.get(`${API_CONFIG.ENDPOINTS.SHOP}?username=${username}`);
  }

  // Purchase shop item
  static async purchaseItem(username: string, itemname: string) {
    return ApiService.post(
      API_CONFIG.ENDPOINTS.SHOP,
      undefined,
      { username: username, itemname: itemname }
    );
  }

  // Update score
  static async updateScore(username: string, score: number) {
    return ApiService.put(
      API_CONFIG.ENDPOINTS.SCORE,
      { user: username, score: score.toString() }
    );
  }
}