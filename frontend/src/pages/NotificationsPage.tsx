import {
  Delete as DeleteIcon,
  Notifications as NotificationsIcon,
} from '@mui/icons-material';
import {
  Alert,
  Box,
  Button,
  Chip,
  CircularProgress,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  IconButton,
  List,
  ListItem,
  ListItemText,
  TablePagination,
  TextField,
  Typography,
} from '@mui/material';
import { useEffect, useState } from 'react';
import { useAppDispatch, useAppSelector } from '../hooks/redux';
import {
  createNotification,
  deleteNotification,
  fetchNotifications,
  markNotificationAsRead,
  setCurrentPage,
  setPageSize,
} from '../store/notificationSlice';
import type { CreateNotificationPayload } from '../types';

export const NotificationsPage: React.FC = () => {
  const dispatch = useAppDispatch();
  const { notifications, pagination, loading, error, currentPage, pageSize } =
    useAppSelector((state) => state.notifications);
  const { user } = useAppSelector((state) => state.auth);

  const [sendDialogOpen, setSendDialogOpen] = useState(false);
  const [sendFormData, setSendFormData] = useState<CreateNotificationPayload>({
    title: '',
    message: '',
  });

  useEffect(() => {
    dispatch(fetchNotifications({ page: currentPage, limit: pageSize }));
  }, [dispatch, currentPage, pageSize]);

  const handleMarkAsRead = async (id?: string) => {
    if (!id) {
      console.warn('Notification ID missing for mark as read.');
      return;
    }
    await dispatch(markNotificationAsRead(id));
    console.log('🚀 ~ handleMarkAsRead ~ id:', id);
  };

  const handleDelete = async (id: string) => {
    if (window.confirm('Are you sure you want to delete this notification?')) {
      await dispatch(deleteNotification(id));
    }
  };

  const handleSendDialogOpen = () => {
    setSendDialogOpen(true);
  };

  const handleSendDialogClose = () => {
    setSendDialogOpen(false);
    setSendFormData({ title: '', message: '' });
  };

  const handleSendFormChange = (
    e: React.ChangeEvent<HTMLInputElement | { name?: string; value: unknown }>,
  ) => {
    setSendFormData({
      ...sendFormData,
      [e.target.name!]: e.target.value,
    });
  };

  const handleSendNotification = async () => {
    if (!sendFormData.title || !sendFormData.message) {
      return;
    }

    const result = await dispatch(createNotification(sendFormData));
    if (createNotification.fulfilled.match(result)) {
      handleSendDialogClose();
      dispatch(fetchNotifications({ page: currentPage, limit: pageSize }));
    }
  };

  const handlePageChange = (_: unknown, newPage: number) => {
    dispatch(setCurrentPage(newPage + 1));
  };

  const handleRowsPerPageChange = (
    event: React.ChangeEvent<HTMLInputElement>,
  ) => {
    const newSize = parseInt(event.target.value, 10);
    dispatch(setPageSize(newSize));
    dispatch(setCurrentPage(1));
  };

  if (loading && notifications.length === 0) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', p: 4 }}>
        <CircularProgress />
      </Box>
    );
  }

  return (
    <Box sx={{ maxWidth: 800, mx: 'auto', p: 2 }}>
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          mb: 3,
        }}
      >
        <Typography
          variant='h4'
          component='h1'
          sx={{ display: 'flex', alignItems: 'center', gap: 1 }}
        >
          <NotificationsIcon />
          Notifications
        </Typography>

        {user?.role === 'admin' && (
          <Button variant='contained' onClick={handleSendDialogOpen}>
            Send Notification
          </Button>
        )}
      </Box>

      {error && (
        <Alert severity='error' sx={{ mb: 2 }}>
          {error}
        </Alert>
      )}

      {notifications.length === 0 ? (
        <Box sx={{ textAlign: 'center', py: 4 }}>
          <NotificationsIcon
            sx={{ fontSize: 48, color: 'text.secondary', mb: 2 }}
          />
          <Typography variant='h6' color='text.secondary'>
            No notifications yet
          </Typography>
        </Box>
      ) : (
        <>
          <List>
            {notifications.map((notification) => (
              <ListItem
                key={notification._id}
                sx={{
                  border: 1,
                  borderColor: 'divider',
                  borderRadius: 1,
                  mb: 1,
                  bgcolor: notification.isRead ? 'grey.50' : 'background.paper',
                }}
                secondaryAction={
                  <Box>
                    {!notification.isRead && (
                      <Button
                        size='small'
                        onClick={() => handleMarkAsRead(notification._id)}
                        sx={{ mr: 1 }}
                      >
                        Mark as Read
                      </Button>
                    )}
                    <IconButton
                      edge='end'
                      onClick={() => handleDelete(notification._id)}
                      title='Delete'
                    >
                      <DeleteIcon />
                    </IconButton>
                  </Box>
                }
              >
                <ListItemText
                  primary={
                    <Box
                      sx={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: 1,
                        mb: 1,
                      }}
                    >
                      <Typography variant='h6'>{notification.title}</Typography>
                      {!notification.isRead && (
                        <Chip label='Unread' color='primary' size='small' />
                      )}
                    </Box>
                  }
                  secondary={
                    <Box>
                      <Typography variant='body1' sx={{ mb: 1 }}>
                        {notification.message}
                      </Typography>
                      <Typography variant='caption' color='text.secondary'>
                        {new Date(notification.createdAt).toLocaleString()}
                      </Typography>
                    </Box>
                  }
                />
              </ListItem>
            ))}
          </List>

          {pagination && pagination.pages > 1 && (
            <TablePagination
              component='div'
              count={pagination.total}
              page={pagination.page - 1}
              onPageChange={handlePageChange}
              rowsPerPage={pagination.limit}
              onRowsPerPageChange={handleRowsPerPageChange}
              rowsPerPageOptions={[5, 10, 25, 50]}
            />
          )}
        </>
      )}

      <Dialog
        open={sendDialogOpen}
        onClose={handleSendDialogClose}
        maxWidth='sm'
        fullWidth
      >
        <DialogTitle>Send Notification</DialogTitle>
        <DialogContent>
          <TextField
            fullWidth
            label='Title'
            name='title'
            value={sendFormData.title}
            onChange={handleSendFormChange}
            margin='normal'
            required
          />
          <TextField
            fullWidth
            label='Message'
            name='message'
            value={sendFormData.message}
            onChange={handleSendFormChange}
            margin='normal'
            multiline
            rows={3}
            required
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={handleSendDialogClose}>Cancel</Button>
          <Button
            onClick={handleSendNotification}
            variant='contained'
            disabled={!sendFormData.title || !sendFormData.message}
          >
            Send
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};
