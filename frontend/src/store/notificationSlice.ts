import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';
import { notificationService } from '../services/api';
import type {
  Notification,
  CreateNotificationPayload,
  NotificationsResponse,
} from '../types';

interface NotificationState {
  notifications: Notification[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    pages: number;
  } | null;
  currentNotification: Notification | null;
  loading: boolean;
  error: string | null;
  currentPage: number;
  pageSize: number;
}

const initialState: NotificationState = {
  notifications: [],
  pagination: null,
  currentNotification: null,
  loading: false,
  error: null,
  currentPage: 1,
  pageSize: 10,
};

export const fetchNotifications = createAsyncThunk(
  'notifications/fetchNotifications',
  async (params: { page?: number; limit?: number }, { rejectWithValue }) => {
    try {
      return await notificationService.getUserNotifications(params);
    } catch {
      return rejectWithValue('Failed to fetch notifications');
    }
  },
);

export const createNotification = createAsyncThunk(
  'notifications/createNotification',
  async (payload: CreateNotificationPayload, { dispatch, rejectWithValue }) => {
    try {
      const result = await notificationService.createNotification(payload);
      await dispatch(fetchNotifications({ page: 1, limit: 10 }));
      return result;
    } catch {
      return rejectWithValue('Failed to create notification');
    }
  },
);

export const markNotificationAsRead = createAsyncThunk(
  'notifications/markAsRead',
  async (id: string, { rejectWithValue }) => {
    try {
      return await notificationService.markAsRead(id);
    } catch {
      return rejectWithValue('Failed to mark notification as read');
    }
  },
);

export const deleteNotification = createAsyncThunk(
  'notifications/deleteNotification',
  async (id: string, { rejectWithValue }) => {
    try {
      await notificationService.deleteNotification(id);
      return id;
    } catch {
      return rejectWithValue('Failed to delete notification');
    }
  },
);

const notificationSlice = createSlice({
  name: 'notifications',
  initialState,
  reducers: {
    clearError(state) {
      state.error = null;
    },
    clearCurrentNotification(state) {
      state.currentNotification = null;
    },
    setCurrentPage(state, action: PayloadAction<number>) {
      state.currentPage = action.payload;
    },
    setPageSize(state, action: PayloadAction<number>) {
      state.pageSize = action.payload;
    },
    addRealTimeNotification(state, action: PayloadAction<Notification>) {
      state.notifications.unshift({ ...action.payload });
      if (state.pagination) {
        state.pagination.total += 1;
        state.pagination.pages = Math.ceil(
          state.pagination.total / state.pagination.limit,
        );
      }
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchNotifications.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(
        fetchNotifications.fulfilled,
        (state, action: PayloadAction<NotificationsResponse>) => {
          state.loading = false;
          state.notifications = action.payload.notifications;
          state.pagination = action.payload.pagination;
        },
      )
      .addCase(fetchNotifications.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      .addCase(createNotification.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(createNotification.fulfilled, (state) => {
        state.loading = false;
      })
      .addCase(createNotification.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      .addCase(markNotificationAsRead.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(
        markNotificationAsRead.fulfilled,
        (state, action: PayloadAction<Notification>) => {
          state.loading = false;
          const index = state.notifications.findIndex(
            (n) => n._id === action.payload._id,
          );
          if (index !== -1) {
            state.notifications[index] = action.payload;
          }
        },
      )
      .addCase(markNotificationAsRead.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      .addCase(deleteNotification.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(
        deleteNotification.fulfilled,
        (state, action: PayloadAction<string>) => {
          state.loading = false;
          state.notifications = state.notifications.filter(
            (n) => n._id !== action.payload,
          );
        },
      )
      .addCase(deleteNotification.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      });
  },
});

export const {
  clearError,
  clearCurrentNotification,
  setCurrentPage,
  setPageSize,
  addRealTimeNotification,
} = notificationSlice.actions;
export default notificationSlice.reducer;
