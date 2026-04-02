import { z } from 'zod';

export const createNotificationSchema = z.object({
  body: z.object({
    title: z
      .string()
      .min(1, 'Title is required')
      .max(100, 'Title must be at most 100 characters long')
      .trim(),
    message: z
      .string()
      .min(1, 'Message is required')
      .max(500, 'Message must be at most 500 characters long')
      .trim(),
  }),
});

export const notificationIdSchema = z.object({
  params: z.object({
    id: z.string().min(1, 'Notification ID is required'),
  }),
});

export type CreateNotificationInput = z.infer<typeof createNotificationSchema>;
export type NotificationIdInput = z.infer<typeof notificationIdSchema>;
