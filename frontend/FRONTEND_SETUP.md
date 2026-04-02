# Task Manager Frontend

Complete React + TypeScript frontend with Redux state management, MUI styling, and JWT authentication.

## 📁 Folder Structure

```
src/
├── components/          # Reusable UI components
│   ├── ProtectedRoute.tsx    # Protected & Public route wrappers
│   ├── TaskForm.tsx          # Task creation/editing modal
│   └── TaskList.tsx          # Task table display
├── pages/              # Page components
│   ├── LoginPage.tsx         # User login
│   ├── SignupPage.tsx        # User registration
│   └── DashboardPage.tsx     # Main task dashboard
├── services/           # API communication
│   └── api.ts               # Axios instance + API services
├── store/              # Redux state management
│   ├── authSlice.ts         # Auth state & async thunks
│   ├── taskSlice.ts         # Task state & async thunks
│   └── index.ts             # Store configuration
├── hooks/              # Custom React hooks
│   └── redux.ts             # Custom Redux hooks
├── types/              # TypeScript interfaces
│   └── index.ts             # All app types
├── utils/              # Utility functions
├── App.tsx             # Main app component with routing
├── main.tsx            # App entry point
└── index.css           # Global styles
```

## 🚀 Features

### Authentication

- ✅ Sign up with name, email, password
- ✅ Login with email & password
- ✅ JWT token management
- ✅ Protected routes
- ✅ Automatic logout on token expiry

### Task Management

- ✅ Create tasks with title, description, status
- ✅ View all user tasks
- ✅ Edit task details
- ✅ Delete tasks
- ✅ Filter by status (Pending, In Progress, Completed)

### State Management

- ✅ Redux Toolkit for state
- ✅ Async thunks for API calls
- ✅ Loading states
- ✅ Error handling
- ✅ Token persistence

### UI/UX

- ✅ Material-UI components
- ✅ Responsive layout
- ✅ Loading spinners
- ✅ Error messages & alerts
- ✅ Form validation

## 📦 Dependencies

```json
{
  "react": "^19.2.4",
  "react-dom": "^19.2.4",
  "@mui/material": "^5.14.0",
  "@mui/icons-material": "^5.14.0",
  "react-router-dom": "^6.20.0",
  "@reduxjs/toolkit": "^1.9.7",
  "react-redux": "^8.1.3",
  "axios": "^1.6.0"
}
```

## 🔧 Setup

### 1. Install Dependencies

```bash
cd frontend
npm install --legacy-peer-deps
```

### 2. Create .env File

```bash
cp .env.example .env
```

### 3. Start Development Server

```bash
npm run dev
```

The app will run at `http://localhost:5173`

## 🔐 Authentication Flow

1. User navigates to `/signup` → creates account
2. System generates JWT token
3. Token stored in localStorage
4. User redirected to `/dashboard`
5. Protected routes check for token
6. Token sent in Authorization header for API calls
7. On logout → token cleared from storage

## 📋 API Endpoints

### Auth

- `POST /api/users/signup` - Register new user
- `POST /api/users/login` - User login

### Tasks (Protected)

- `GET /api/tasks` - Fetch all tasks
- `GET /api/tasks/:id` - Fetch single task
- `POST /api/tasks` - Create task
- `PUT /api/tasks/:id` - Update task
- `DELETE /api/tasks/:id` - Delete task

## 🎯 Usage Examples

### Login

```typescript
dispatch(login({ email: 'user@example.com', password: 'pass123' }));
```

### Create Task

```typescript
dispatch(
  createTask({
    title: 'My Task',
    description: 'Task description',
    status: 'Pending',
  }),
);
```

### Update Task

```typescript
dispatch(
  updateTask({
    id: 'task-id',
    payload: { status: 'Completed' },
  }),
);
```

## 🚦 Running the App

```bash
# Start backend (from backend/)
npm run dev

# Start frontend (from frontend/)
npm run dev
```

Both should run on their respective ports:

- Backend: http://localhost:5000
- Frontend: http://localhost:5173
