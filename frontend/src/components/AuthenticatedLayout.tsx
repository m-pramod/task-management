import type { ReactNode } from 'react';
import useSocket from '../hooks/useSocket';

interface AuthenticatedLayoutProps {
  children: ReactNode;
}

const AuthenticatedLayout = ({ children }: AuthenticatedLayoutProps) => {
  useSocket();

  return <>{children}</>;
};

export default AuthenticatedLayout;
