import { Router } from 'express';
import {
  createNotification,
  getUserNotifications,
  markAsRead,
  deleteNotification,
} from '../controllers/notification.controller';
import { authenticateToken } from '../middlewares/auth.middleware';

const router = Router();

router.use(authenticateToken);

router.post('/', createNotification);

router.get('/', getUserNotifications);

router.put('/:id/read', markAsRead);

router.delete('/:id', deleteNotification);

export default router;
