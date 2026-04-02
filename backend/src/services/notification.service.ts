import notificationRepository from '../repositories/notification.repository';
import userRepository from '../repositories/user.repository';
import { NotificationDocument } from '../models/notification.model';

export interface CreateNotificationPayload {
  title: string;
  message: string;
}

export interface NotificationListResponse {
  notifications: NotificationDocument[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    pages: number;
  };
}

export interface CreateNotificationResponse {
  message: string;
  totalRecipients: number;
}

export class NotificationService {
  async createNotification(
    payload: CreateNotificationPayload,
  ): Promise<CreateNotificationResponse> {
    const users = await userRepository.findAll();
    const notifications = users.map((user) => ({
      title: payload.title,
      message: payload.message,
      userId: user._id,
    }));

    const createdNotifications =
      await notificationRepository.createBulk(notifications);

    const io = (global as any).io;
    if (io) {
      users.forEach((user, index) => {
        io.to(user._id.toString()).emit('notification', {
          _id: createdNotifications[index]._id,
          title: payload.title,
          message: payload.message,
          isRead: false,
          createdAt: createdNotifications[index].createdAt,
        });
      });
    }

    return {
      message: 'Notification sent to all users',
      totalRecipients: users.length,
    };
  }

  async getUserNotifications(
    userId: string,
    options?: {
      page?: number;
      limit?: number;
    },
  ): Promise<NotificationListResponse> {
    const { page = 1, limit = 10 } = options || {};

    const notifications = await notificationRepository.findByUserId(userId, {
      page,
      limit,
    });
    const total = await notificationRepository.countDocuments(userId);

    return {
      notifications,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit),
      },
    };
  }

  async markAsRead(
    id: string,
    userId: string,
  ): Promise<NotificationDocument | null> {
    return await notificationRepository.update(id, userId, { isRead: true });
  }

  async deleteNotification(
    id: string,
    userId: string,
  ): Promise<NotificationDocument | null> {
    return await notificationRepository.delete(id, userId);
  }
}

export default new NotificationService();
