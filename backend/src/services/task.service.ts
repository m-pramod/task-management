import taskRepository from '../repositories/task.repository';
import { TaskDocument } from '../models/task.model';

export interface CreateTaskPayload {
  title: string;
  description?: string;
  status?: 'Pending' | 'In Progress' | 'Completed';
}

export interface UpdateTaskPayload {
  title?: string;
  description?: string;
  status?: 'Pending' | 'In Progress' | 'Completed';
}

export interface TaskListResponse {
  tasks: TaskDocument[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    pages: number;
  };
}

export class TaskService {
  async getTasks(
    userId: string,
    options?: {
      page?: number;
      limit?: number;
      search?: string;
    },
  ): Promise<TaskListResponse> {
    const { page = 1, limit = 10, search } = options || {};

    const tasks = await taskRepository.findAll(userId, { page, limit, search });
    const total = await taskRepository.countDocuments(userId, search);

    return {
      tasks,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit),
      },
    };
  }

  async getTaskById(id: string, userId: string): Promise<TaskDocument | null> {
    return await taskRepository.findById(id, userId);
  }

  async createTask(
    payload: CreateTaskPayload,
    userId: string,
  ): Promise<TaskDocument> {
    return await taskRepository.create({
      ...payload,
      status: payload.status || 'Pending',
      userId,
    });
  }

  async updateTask(
    id: string,
    payload: UpdateTaskPayload,
    userId: string,
  ): Promise<TaskDocument | null> {
    return await taskRepository.update(id, userId, payload);
  }

  async deleteTask(id: string, userId: string): Promise<TaskDocument | null> {
    return await taskRepository.delete(id, userId);
  }
}

export default new TaskService();
