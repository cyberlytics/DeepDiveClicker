import { API_CONFIG } from "../api.config";
import { AuthService } from "./authService";

export class ApiService {
  private static getHeaders(): HeadersInit {
    const token = AuthService.getToken();
    return {
      'Content-Type': 'application/json',
      ...(token && { 'Authorization': `Bearer ${token}` })
    };
  }

  static async get(endpoint: string, params?: Record<string, string>) {
    const url = new URL(`${API_CONFIG.BASE_URL}${endpoint}`);
    if (params) {
      Object.entries(params).forEach(([key, value]) => {
        url.searchParams.append(key, value);
      });
    }

    const response = await fetch(url.toString(), {
      method: 'GET',
      headers: this.getHeaders(),
    });

    if (!response.ok) {
      throw new Error(await response.text() || 'Request failed');
    }

    const text = await response.text();
    return text ? JSON.parse(text) : {};
  }

  static async post(endpoint: string, data?: any, params?: Record<string, string>) {
    const url = new URL(`${API_CONFIG.BASE_URL}${endpoint}`);
    if (params) {
      Object.entries(params).forEach(([key, value]) => {
        url.searchParams.append(key, value);
      });
    }

    const response = await fetch(url.toString(), {
      method: 'POST',
      headers: this.getHeaders(),
      body: data ? JSON.stringify(data) : undefined,
    });

    if (!response.ok) {
      throw new Error(await response.text() || 'Request failed');
    }

    const text = await response.text();
    return text ? JSON.parse(text) : {};
  }

  static async put(endpoint: string, params?: Record<string, string>) {
    const url = new URL(`${API_CONFIG.BASE_URL}${endpoint}`);
    if (params) {
      Object.entries(params).forEach(([key, value]) => {
        url.searchParams.append(key, value);
      });
    }

    const response = await fetch(url.toString(), {
      method: 'PUT',
      headers: this.getHeaders(),
    });

    if (!response.ok) {
      throw new Error(await response.text() || 'Request failed');
    }

    const text = await response.text();
    return text ? JSON.parse(text) : {};
  }
}