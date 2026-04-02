import Task, { TaskDocument } from '../models/task.model';

export class TaskRepository {
  async create(taskData: {
    title: string;
    description?: string;
    status: 'Pending' | 'In Progress' | 'Completed';
    userId: string;
  }): Promise<TaskDocument> {
    const task = new Task(taskData);
    return await task.save();
  }

  async findById(id: string, userId: string): Promise<TaskDocument | null> {
    return (await Task.findOne({
      _id: id,
      userId,
    })) as unknown as TaskDocument | null;
  }

  async findAll(
    userId: string,
    options?: {
      page?: number;
      limit?: number;
      search?: string;
    },
  ): Promise<TaskDocument[]> {
    const { page = 1, limit = 10, search } = options || {};
    const skip = (page - 1) * limit;

    const searchQuery = search
      ? {
          userId,
          $or: [
            { title: { $regex: search, $options: 'i' } },
            { description: { $regex: search, $options: 'i' } },
          ],
        }
      : { userId };

    return await Task.find(searchQuery)
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit);
  }

  async update(
    id: string,
    userId: string,
    updateData: Partial<{
      title: string;
      description: string;
      status: 'Pending' | 'In Progress' | 'Completed';
    }>,
  ): Promise<TaskDocument | null> {
    return (await Task.findOneAndUpdate(
      { _id: id, userId },
      { ...updateData, updatedAt: new Date() },
      { new: true, runValidators: true },
    )) as unknown as TaskDocument | null;
  }

  async delete(id: string, userId: string): Promise<TaskDocument | null> {
    return (await Task.findOneAndDelete({
      _id: id,
      userId,
    })) as unknown as TaskDocument | null;
  }

  async countDocuments(userId: string, search?: string): Promise<number> {
    const searchQuery = search
      ? {
          userId,
          $or: [
            { title: { $regex: search, $options: 'i' } },
            { description: { $regex: search, $options: 'i' } },
          ],
        }
      : { userId };

    return await Task.countDocuments(searchQuery);
  }
}

export default new TaskRepository();
