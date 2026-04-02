import mongoose, { Schema, Document } from 'mongoose';

export interface NotificationDocument extends Document {
  title: string;
  message: string;
  userId: mongoose.Types.ObjectId;
  isRead: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const NotificationSchema = new Schema<NotificationDocument>(
  {
    title: { type: String, required: true, trim: true },
    message: { type: String, required: true, trim: true },
    userId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    isRead: { type: Boolean, default: false },
  },
  { timestamps: true },
);

export default mongoose.model<NotificationDocument>(
  'Notification',
  NotificationSchema,
);
