import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';
import { taskService } from '../services/api';
import type {
  Task,
  CreateTaskPayload,
  UpdateTaskPayload,
  TasksResponse,
  PaginationInfo,
} from '../types';

interface TaskState {
  tasks: Task[];
  pagination: PaginationInfo | null;
  currentTask: Task | null;
  loading: boolean;
  error: string | null;
  searchQuery: string;
  currentPage: number;
  pageSize: number;
}

const initialState: TaskState = {
  tasks: [],
  pagination: null,
  currentTask: null,
  loading: false,
  error: null,
  searchQuery: '',
  currentPage: 1,
  pageSize: 10,
};

export const fetchTasks = createAsyncThunk(
  'tasks/fetchTasks',
  async (
    params: { page?: number; limit?: number; search?: string },
    { rejectWithValue },
  ) => {
    try {
      return await taskService.getTasks(params);
    } catch {
      return rejectWithValue('Failed to fetch tasks');
    }
  },
);

export const fetchTaskById = createAsyncThunk(
  'tasks/fetchTaskById',
  async (id: string, { rejectWithValue }) => {
    try {
      return await taskService.getTaskById(id);
    } catch {
      return rejectWithValue('Failed to fetch task');
    }
  },
);

export const createTask = createAsyncThunk(
  'tasks/createTask',
  async (payload: CreateTaskPayload, { rejectWithValue }) => {
    try {
      return await taskService.createTask(payload);
    } catch {
      return rejectWithValue('Failed to create task');
    }
  },
);

export const updateTask = createAsyncThunk(
  'tasks/updateTask',
  async (
    { id, payload }: { id: string; payload: UpdateTaskPayload },
    { rejectWithValue },
  ) => {
    try {
      return await taskService.updateTask(id, payload);
    } catch {
      return rejectWithValue('Failed to update task');
    }
  },
);

export const deleteTask = createAsyncThunk(
  'tasks/deleteTask',
  async (id: string, { rejectWithValue }) => {
    try {
      await taskService.deleteTask(id);
      return id;
    } catch {
      return rejectWithValue('Failed to delete task');
    }
  },
);

const taskSlice = createSlice({
  name: 'tasks',
  initialState,
  reducers: {
    clearError(state) {
      state.error = null;
    },
    clearCurrentTask(state) {
      state.currentTask = null;
    },
    setSearchQuery(state, action: PayloadAction<string>) {
      state.searchQuery = action.payload;
    },
    setCurrentPage(state, action: PayloadAction<number>) {
      state.currentPage = action.payload;
    },
    setPageSize(state, action: PayloadAction<number>) {
      state.pageSize = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchTasks.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(
        fetchTasks.fulfilled,
        (state, action: PayloadAction<TasksResponse>) => {
          state.loading = false;
          state.tasks = action.payload.tasks;
          state.pagination = action.payload.pagination;
        },
      )
      .addCase(fetchTasks.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      .addCase(fetchTaskById.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(
        fetchTaskById.fulfilled,
        (state, action: PayloadAction<Task>) => {
          state.loading = false;
          state.currentTask = action.payload;
        },
      )
      .addCase(fetchTaskById.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      .addCase(createTask.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(createTask.fulfilled, (state, action: PayloadAction<Task>) => {
        state.loading = false;
        state.tasks.unshift(action.payload);
      })
      .addCase(createTask.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      .addCase(updateTask.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(updateTask.fulfilled, (state, action: PayloadAction<Task>) => {
        state.loading = false;
        const index = state.tasks.findIndex(
          (t) => t._id === action.payload._id,
        );
        if (index !== -1) {
          state.tasks[index] = action.payload;
        }
        state.currentTask = action.payload;
      })
      .addCase(updateTask.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      .addCase(deleteTask.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(deleteTask.fulfilled, (state, action: PayloadAction<string>) => {
        state.loading = false;
        state.tasks = state.tasks.filter((t) => t._id !== action.payload);
      })
      .addCase(deleteTask.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      });
  },
});

export const {
  clearError,
  clearCurrentTask,
  setSearchQuery,
  setCurrentPage,
  setPageSize,
} = taskSlice.actions;
export default taskSlice.reducer;
