import { Navigate } from 'react-router-dom';
import { useAppSelector } from '../hooks/redux';
import AuthenticatedLayout from './AuthenticatedLayout';

interface ProtectedRouteProps {
  children: React.ReactNode;
}

export const ProtectedRoute: React.FC<ProtectedRouteProps> = ({ children }) => {
  const { token } = useAppSelector((state) => state.auth);

  if (!token) {
    return <Navigate to='/login' replace />;
  }

  return <AuthenticatedLayout>{children}</AuthenticatedLayout>;
};

export const PublicRoute: React.FC<ProtectedRouteProps> = ({ children }) => {
  const { token } = useAppSelector((state) => state.auth);

  if (token) {
    return <Navigate to='/dashboard' replace />;
  }

  return children;
};
