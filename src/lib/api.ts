import { ApiResponse, User, Assessment, DietPlan, Product, Order, PaginatedResponse } from '@/types';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';

// Helper function to get auth token
const getAuthToken = (): string | null => {
  if (typeof window !== 'undefined') {
    return localStorage.getItem('token');
  }
  return null;
};

// Helper function to create headers
const getHeaders = (includeAuth: boolean = true): HeadersInit => {
  const headers: HeadersInit = {
    'Content-Type': 'application/json',
  };

  if (includeAuth) {
    const token = getAuthToken();
    if (token) {
      headers.Authorization = `Bearer ${token}`;
    }
  }

  return headers;
};

// Generic API request function
async function apiRequest<T>(
  endpoint: string,
  options: RequestInit = {}
): Promise<ApiResponse<T>> {
  try {
    const url = `${API_BASE_URL}${endpoint}`;
    const response = await fetch(url, {
      ...options,
      headers: {
        ...getHeaders(options.method !== 'GET'),
        ...options.headers,
      },
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || 'API request failed');
    }

    return data;
  } catch (error) {
    console.error('API request error:', error);
    return {
      success: false,
      message: error instanceof Error ? error.message : 'Unknown error occurred',
    };
  }
}

// Auth API
export const authAPI = {
  login: async (email: string, password: string): Promise<ApiResponse<{ user: User; token: string }>> => {
    return apiRequest('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    });
  },

  register: async (userData: {
    name: string;
    email: string;
    password: string;
    phone?: string;
  }): Promise<ApiResponse<{ user: User; token: string }>> => {
    return apiRequest('/auth/register', {
      method: 'POST',
      body: JSON.stringify(userData),
    });
  },

  getProfile: async (): Promise<ApiResponse<User>> => {
    return apiRequest('/auth/profile');
  },

  updateProfile: async (userData: Partial<User>): Promise<ApiResponse<User>> => {
    return apiRequest('/auth/profile', {
      method: 'PUT',
      body: JSON.stringify(userData),
    });
  },

  changePassword: async (currentPassword: string, newPassword: string): Promise<ApiResponse<{ message: string }>> => {
    return apiRequest('/auth/change-password', {
      method: 'PUT',
      body: JSON.stringify({ currentPassword, newPassword }),
    });
  },
};

// Assessment API
export const assessmentAPI = {
  create: async (responses: any, completed: boolean = false): Promise<ApiResponse<Assessment>> => {
    return apiRequest('/assessment', {
      method: 'POST',
      body: JSON.stringify({ responses, completed }),
    });
  },

  getAll: async (): Promise<ApiResponse<Assessment[]>> => {
    return apiRequest('/assessment');
  },

  getById: async (id: string): Promise<ApiResponse<Assessment>> => {
    return apiRequest(`/assessment/${id}`);
  },

  update: async (id: string, responses: Assessment['responses'], completed?: boolean): Promise<ApiResponse<Assessment>> => {
    return apiRequest(`/assessment/${id}`, {
      method: 'PUT',
      body: JSON.stringify({ responses, completed }),
    });
  },

  delete: async (id: string): Promise<ApiResponse<{ message: string }>> => {
    return apiRequest(`/assessment/${id}`, {
      method: 'DELETE',
    });
  },
};

// Diet API
export const dietAPI = {
  create: async (assessmentId: string): Promise<ApiResponse<DietPlan>> => {
    return apiRequest('/diet', {
      method: 'POST',
      body: JSON.stringify({ assessmentId }),
    });
  },

  getAll: async (): Promise<ApiResponse<DietPlan[]>> => {
    return apiRequest('/diet');
  },

  getById: async (id: string): Promise<ApiResponse<DietPlan>> => {
    return apiRequest(`/diet/${id}`);
  },

  update: async (id: string, updates: Partial<DietPlan>): Promise<ApiResponse<DietPlan>> => {
    return apiRequest(`/diet/${id}`, {
      method: 'PUT',
      body: JSON.stringify(updates),
    });
  },

  delete: async (id: string): Promise<ApiResponse<{ message: string }>> => {
    return apiRequest(`/diet/${id}`, {
      method: 'DELETE',
    });
  },
};

// Products API
export const productsAPI = {
  getAll: async (params?: {
    category?: string;
    search?: string;
    minPrice?: number;
    maxPrice?: number;
    sortBy?: string;
    sortOrder?: string;
    page?: number;
    limit?: number;
  }): Promise<ApiResponse<PaginatedResponse<Product>>> => {
    const queryParams = new URLSearchParams();
    if (params) {
      Object.entries(params).forEach(([key, value]) => {
        if (value !== undefined && value !== null) {
          queryParams.append(key, value.toString());
        }
      });
    }

    const query = queryParams.toString();
    return apiRequest(`/products${query ? `?${query}` : ''}`);
  },

  getById: async (id: string): Promise<ApiResponse<Product>> => {
    return apiRequest(`/products/${id}`);
  },

  getCategories: async (): Promise<ApiResponse<string[]>> => {
    return apiRequest('/products/categories/all');
  },
};

// Orders API
export const ordersAPI = {
  create: async (orderData: {
    items: Array<{ productId: string; quantity: number }>;
    shippingAddress: any;
    paymentMethod: string;
  }): Promise<ApiResponse<Order>> => {
    return apiRequest('/orders', {
      method: 'POST',
      body: JSON.stringify(orderData),
    });
  },

  getAll: async (): Promise<ApiResponse<Order[]>> => {
    return apiRequest('/orders');
  },

  getById: async (id: string): Promise<ApiResponse<Order>> => {
    return apiRequest(`/orders/${id}`);
  },

  updateStatus: async (id: string, status: Order['status']): Promise<ApiResponse<Order>> => {
    return apiRequest(`/orders/${id}/status`, {
      method: 'PUT',
      body: JSON.stringify({ status }),
    });
  },
};

// Admin API
export const adminAPI = {
  getUsers: async (params?: {
    page?: number;
    limit?: number;
  }): Promise<ApiResponse<PaginatedResponse<User>>> => {
    const queryParams = new URLSearchParams();
    if (params) {
      Object.entries(params).forEach(([key, value]) => {
        if (value !== undefined && value !== null) {
          queryParams.append(key, value.toString());
        }
      });
    }

    const query = queryParams.toString();
    return apiRequest(`/admin/users${query ? `?${query}` : ''}`);
  },

  getUserById: async (id: string): Promise<ApiResponse<User>> => {
    return apiRequest(`/admin/users/${id}`);
  },

  updateUser: async (id: string, updates: Partial<User>): Promise<ApiResponse<User>> => {
    return apiRequest(`/admin/users/${id}`, {
      method: 'PUT',
      body: JSON.stringify(updates),
    });
  },

  deleteUser: async (id: string): Promise<ApiResponse<{ message: string }>> => {
    return apiRequest(`/admin/users/${id}`, {
      method: 'DELETE',
    });
  },

  getProducts: async (params?: {
    page?: number;
    limit?: number;
  }): Promise<ApiResponse<PaginatedResponse<Product>>> => {
    const queryParams = new URLSearchParams();
    if (params) {
      Object.entries(params).forEach(([key, value]) => {
        if (value !== undefined && value !== null) {
          queryParams.append(key, value.toString());
        }
      });
    }

    const query = queryParams.toString();
    return apiRequest(`/admin/products${query ? `?${query}` : ''}`);
  },

  createProduct: async (productData: Omit<Product, '_id' | 'createdAt' | 'updatedAt'>): Promise<ApiResponse<Product>> => {
    return apiRequest('/admin/products', {
      method: 'POST',
      body: JSON.stringify(productData),
    });
  },

  updateProduct: async (id: string, updates: Partial<Product>): Promise<ApiResponse<Product>> => {
    return apiRequest(`/admin/products/${id}`, {
      method: 'PUT',
      body: JSON.stringify(updates),
    });
  },

  deleteProduct: async (id: string): Promise<ApiResponse<{ message: string }>> => {
    return apiRequest(`/admin/products/${id}`, {
      method: 'DELETE',
    });
  },

  getOrders: async (params?: {
    page?: number;
    limit?: number;
    status?: string;
  }): Promise<ApiResponse<PaginatedResponse<Order>>> => {
    const queryParams = new URLSearchParams();
    if (params) {
      Object.entries(params).forEach(([key, value]) => {
        if (value !== undefined && value !== null) {
          queryParams.append(key, value.toString());
        }
      });
    }

    const query = queryParams.toString();
    return apiRequest(`/admin/orders${query ? `?${query}` : ''}`);
  },

  getAnalytics: async (): Promise<ApiResponse<Record<string, unknown>>> => {
    return apiRequest('/admin/analytics');
  },
};

// Utility functions
export const setAuthToken = (token: string) => {
  if (typeof window !== 'undefined') {
    localStorage.setItem('token', token);
  }
};

export const removeAuthToken = () => {
  if (typeof window !== 'undefined') {
    localStorage.removeItem('token');
  }
};

export const isAuthenticated = (): boolean => {
  if (typeof window !== 'undefined') {
    return !!localStorage.getItem('token');
  }
  return false;
};
