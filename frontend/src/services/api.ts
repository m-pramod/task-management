import axios, { type AxiosInstance } from 'axios';
import type {
  AuthResponse,
  SignUpPayload,
  LoginPayload,
  CreateTaskPayload,
  UpdateTaskPayload,
  Task,
  TasksResponse,
  Notification,
  NotificationsResponse,
  CreateNotificationPayload,
} from '../types';

const API_BASE_URL = 'http://localhost:5000/api';

const axiosInstance: AxiosInstance = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

axiosInstance.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

axiosInstance.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  },
);

export const authService = {
  signUp: async (payload: SignUpPayload): Promise<AuthResponse> => {
    const response = await axiosInstance.post<AuthResponse>(
      '/users/signup',
      payload,
    );
    return response.data;
  },

  login: async (payload: LoginPayload): Promise<AuthResponse> => {
    const response = await axiosInstance.post<AuthResponse>(
      '/users/login',
      payload,
    );
    return response.data;
  },
};

export const taskService = {
  getTasks: async (params?: {
    page?: number;
    limit?: number;
    search?: string;
  }): Promise<TasksResponse> => {
    const queryParams = new URLSearchParams();
    if (params?.page) queryParams.append('page', params.page.toString());
    if (params?.limit) queryParams.append('limit', params.limit.toString());
    if (params?.search) queryParams.append('search', params.search);

    const url = `/tasks${queryParams.toString() ? `?${queryParams.toString()}` : ''}`;
    const response = await axiosInstance.get<TasksResponse>(url);
    return response.data;
  },

  getTaskById: async (id: string) => {
    const response = await axiosInstance.get(`/tasks/${id}`);
    return response.data;
  },

  createTask: async (payload: CreateTaskPayload): Promise<Task> => {
    const response = await axiosInstance.post<Task>('/tasks', payload);
    return response.data;
  },

  updateTask: async (id: string, payload: UpdateTaskPayload): Promise<Task> => {
    const response = await axiosInstance.put<Task>(`/tasks/${id}`, payload);
    return response.data;
  },

  deleteTask: async (id: string) => {
    const response = await axiosInstance.delete(`/tasks/${id}`);
    return response.data;
  },
};

export const notificationService = {
  createNotification: async (
    payload: CreateNotificationPayload,
  ): Promise<{ message: string; totalRecipients: number }> => {
    const response = await axiosInstance.post<{
      message: string;
      totalRecipients: number;
    }>('/notifications', payload);
    return response.data;
  },

  getUserNotifications: async (params?: {
    page?: number;
    limit?: number;
  }): Promise<NotificationsResponse> => {
    const queryParams = new URLSearchParams();
    if (params?.page) queryParams.append('page', params.page.toString());
    if (params?.limit) queryParams.append('limit', params.limit.toString());

    const url = `/notifications${queryParams.toString() ? `?${queryParams.toString()}` : ''}`;
    const response = await axiosInstance.get<NotificationsResponse>(url);
    return response.data;
  },

  markAsRead: async (id: string): Promise<Notification> => {
    const response = await axiosInstance.put<Notification>(
      `/notifications/${id}/read`,
    );
    return response.data;
  },

  deleteNotification: async (id: string) => {
    const response = await axiosInstance.delete(`/notifications/${id}`);
    return response.data;
  },
};

export default axiosInstance;
