import AsyncStorage from '@react-native-async-storage/async-storage';
import { ipAddress } from './IpPublic';

export interface User {
  id: number;
  name: string;
  email: string;
  phone?: string;
  balance: number;
}

export interface Transaction {
  id: number;
  type: 'sent' | 'received' | 'topup';
  amount: number;
  recipient?: string;
  sender?: string;
  notes?: string;
  date: string;
  status: 'success' | 'pending' | 'failed';
}

class ApiService {
  private async getToken(): Promise<string | null> {
    return await AsyncStorage.getItem('userToken');
  }

  private async request(endpoint: string, options: RequestInit = {}) {
    const token = await this.getToken();
    
    const headers = {
      'Accept': 'application/json',
      'Content-Type': 'application/json',
      ...(token && { 'Authorization': `Bearer ${token}` }),
      ...options.headers,
    };

    const response = await fetch(`${ipAddress}${endpoint}`, {
      ...options,
      headers,
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || 'Something went wrong');
    }

    return data;
  }

  async getUserProfile(): Promise<User> {
    return await this.request('/user/profile');
  }

  async getUserBalance(): Promise<{ balance: number }> {
    return await this.request('/user/balance');
  }

  async getTransactions(filter?: string): Promise<Transaction[]> {
    const query = filter ? `?type=${filter}` : '';
    return await this.request(`/transactions${query}`);
  }

  async sendMoney(recipient: string, amount: number, notes?: string): Promise<any> {
    return await this.request('/transfer', {
      method: 'POST',
      body: JSON.stringify({ recipient, amount, notes }),
    });
  }

  async topUpBalance(amount: number, method: string): Promise<any> {
    return await this.request('/topup', {
      method: 'POST',
      body: JSON.stringify({ amount, method }),
    });
  }

  async updateProfile(data: Partial<User>): Promise<User> {
    return await this.request('/user/profile', {
      method: 'PUT',
      body: JSON.stringify(data),
    });
  }

  async logout(): Promise<void> {
    await AsyncStorage.removeItem('userToken');
    await AsyncStorage.removeItem('userData');
  }
}

export default new ApiService();
