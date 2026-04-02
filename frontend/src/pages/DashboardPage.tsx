import { useEffect, useState } from 'react';
import {
  Box,
  Button,
  Container,
  Typography,
  AppBar,
  Toolbar,
  Paper,
  Grid,
} from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '../hooks/redux';
import { logout } from '../store/authSlice';
import { fetchTasks, clearCurrentTask } from '../store/taskSlice';
import { TaskForm } from '../components/TaskForm';
import { TaskList } from '../components/TaskList';
import type { Task } from '../types';

export const DashboardPage: React.FC = () => {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const { user } = useAppSelector((state) => state.auth);
  const [openForm, setOpenForm] = useState(false);
  const [selectedTask, setSelectedTask] = useState<Task | null>(null);

  useEffect(() => {
    dispatch(fetchTasks({}));
  }, [dispatch]);

  const handleOpenForm = () => {
    setSelectedTask(null);
    dispatch(clearCurrentTask());
    setOpenForm(true);
  };

  const handleEditTask = (task: Task) => {
    setSelectedTask(task);
    setOpenForm(true);
  };

  const handleCloseForm = () => {
    setOpenForm(false);
    setSelectedTask(null);
    dispatch(clearCurrentTask());
  };

  const handleLogout = () => {
    dispatch(logout());
    navigate('/login');
  };

  return (
    <Box sx={{ minHeight: '100vh', backgroundColor: '#fafafa' }}>
      <AppBar position='static'>
        <Toolbar>
          <Typography variant='h6' sx={{ flexGrow: 1, fontWeight: 'bold' }}>
            Task Manager
          </Typography>
          <Button
            color='inherit'
            onClick={() => navigate('/notifications')}
            sx={{ mr: 2 }}
          >
            Notifications
          </Button>
          <Typography sx={{ mr: 3 }}>Welcome, {user?.name}</Typography>
          <Button color='inherit' onClick={handleLogout}>
            Logout
          </Button>
        </Toolbar>
      </AppBar>

      <Container maxWidth='lg' sx={{ py: 4 }}>
        <Grid container spacing={3}>
          <Grid item xs={12}>
            <Paper sx={{ p: 3 }}>
              <Box
                sx={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  mb: 3,
                }}
              >
                <Typography variant='h5' sx={{ fontWeight: 'bold' }}>
                  My Tasks
                </Typography>
                <Button variant='contained' onClick={handleOpenForm}>
                  + New Task
                </Button>
              </Box>

              <TaskList onEdit={handleEditTask} />
            </Paper>
          </Grid>
        </Grid>
      </Container>

      <TaskForm
        key={selectedTask?._id || 'new'}
        open={openForm}
        onClose={handleCloseForm}
        task={selectedTask}
      />
    </Box>
  );
};
