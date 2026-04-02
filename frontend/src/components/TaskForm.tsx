import { useState } from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Button,
  CircularProgress,
  Alert,
  MenuItem,
} from '@mui/material';
import { useAppDispatch, useAppSelector } from '../hooks/redux';
import { createTask, updateTask } from '../store/taskSlice';
import type { Task, CreateTaskPayload, UpdateTaskPayload } from '../types';

interface TaskFormProps {
  open: boolean;
  onClose: () => void;
  task?: Task | null;
}

export const TaskForm: React.FC<TaskFormProps> = ({ open, onClose, task }) => {
  const dispatch = useAppDispatch();
  const { loading, error } = useAppSelector((state) => state.tasks);

  const [formData, setFormData] = useState<{
    title: string;
    description: string;
    status: 'Pending' | 'In Progress' | 'Completed';
  }>(() => ({
    title: task?.title || '',
    description: task?.description || '',
    status: task?.status || 'Pending',
  }));

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.title.trim()) {
      alert('Title is required');
      return;
    }

    if (task) {
      const updatePayload: UpdateTaskPayload = {
        title: formData.title,
        description: formData.description || undefined,
        status: formData.status,
      };
      const result = await dispatch(
        updateTask({ id: task._id, payload: updatePayload }),
      );
      if (updateTask.fulfilled.match(result)) {
        onClose();
      }
    } else {
      const createPayload: CreateTaskPayload = {
        title: formData.title,
        description: formData.description || undefined,
        status: formData.status,
      };
      const result = await dispatch(createTask(createPayload));
      if (createTask.fulfilled.match(result)) {
        onClose();
      }
    }
  };

  return (
    <Dialog open={open} onClose={onClose} maxWidth='sm' fullWidth>
      <DialogTitle>{task ? 'Edit Task' : 'Create New Task'}</DialogTitle>
      <DialogContent>
        {error && (
          <Alert severity='error' sx={{ mb: 2 }}>
            {error}
          </Alert>
        )}

        <TextField
          fullWidth
          label='Title'
          name='title'
          value={formData.title}
          onChange={handleChange}
          margin='normal'
          required
          disabled={loading}
        />

        <TextField
          fullWidth
          label='Description'
          name='description'
          value={formData.description}
          onChange={handleChange}
          margin='normal'
          multiline
          rows={4}
          disabled={loading}
        />

        <TextField
          fullWidth
          select
          label='Status'
          name='status'
          value={formData.status}
          onChange={handleChange}
          margin='normal'
          disabled={loading}
        >
          <MenuItem value='Pending'>Pending</MenuItem>
          <MenuItem value='In Progress'>In Progress</MenuItem>
          <MenuItem value='Completed'>Completed</MenuItem>
        </TextField>
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose} disabled={loading}>
          Cancel
        </Button>
        <Button onClick={handleSubmit} variant='contained' disabled={loading}>
          {loading ? (
            <CircularProgress size={24} />
          ) : task ? (
            'Update'
          ) : (
            'Create'
          )}
        </Button>
      </DialogActions>
    </Dialog>
  );
};
