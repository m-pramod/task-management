import mongoose, { Schema, Document } from 'mongoose';

export type TaskStatus = 'Pending' | 'In Progress' | 'Completed';

export interface TaskDocument extends Document {
  title: string;
  description?: string;
  status: TaskStatus;
  userId: mongoose.Types.ObjectId;
  createdAt: Date;
  updatedAt: Date;
}

const TaskSchema = new Schema<TaskDocument>(
  {
    title: { type: String, required: true, trim: true },
    description: { type: String, trim: true },
    status: {
      type: String,
      enum: ['Pending', 'In Progress', 'Completed'],
      default: 'Pending',
    },
    userId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  },
  { timestamps: true },
);

export default mongoose.model<TaskDocument>('Task', TaskSchema);
