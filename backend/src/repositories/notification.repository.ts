import Notification, {
  NotificationDocument,
} from '../models/notification.model';
import mongoose from 'mongoose';

export class NotificationRepository {
  async createBulk(
    notificationData: {
      title: string;
      message: string;
      userId: mongoose.Types.ObjectId;
    }[],
  ): Promise<NotificationDocument[]> {
    return await Notification.insertMany(notificationData);
  }

  async findByUserId(
    userId: string | mongoose.Types.ObjectId,
    options?: {
      page?: number;
      limit?: number;
    },
  ): Promise<NotificationDocument[]> {
    const { page = 1, limit = 10 } = options || {};
    const skip = (page - 1) * limit;

    return (await Notification.find({ userId })
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit)) as unknown as NotificationDocument[];
  }

  async findOne(
    id: string | mongoose.Types.ObjectId,
    userId: string | mongoose.Types.ObjectId,
  ): Promise<NotificationDocument | null> {
    return (await Notification.findOne({
      _id: id,
      userId,
    })) as unknown as NotificationDocument | null;
  }

  async update(
    id: string | mongoose.Types.ObjectId,
    userId: string | mongoose.Types.ObjectId,
    updateData: Partial<{
      isRead: boolean;
    }>,
  ): Promise<NotificationDocument | null> {
    return (await Notification.findOneAndUpdate(
      { _id: id, userId },
      updateData,
      { new: true },
    )) as unknown as NotificationDocument | null;
  }

  async delete(
    id: string | mongoose.Types.ObjectId,
    userId: string | mongoose.Types.ObjectId,
  ): Promise<NotificationDocument | null> {
    return (await Notification.findOneAndDelete({
      _id: id,
      userId,
    })) as unknown as NotificationDocument | null;
  }

  async countDocuments(
    userId: string | mongoose.Types.ObjectId,
  ): Promise<number> {
    return await Notification.countDocuments({ userId });
  }
}

export default new NotificationRepository();
