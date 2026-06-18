import { Navigate } from 'react-router-dom';
import useAuth from '@/hooks/useAuth.js';

const RoleRoute = ({ roles, children }) => {
  const { role, isAuthenticated } = useAuth();

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  if (!role || !roles.includes(role)) {
    return <Navigate to="/unauthorized" replace />;
  }

  return children;
};

export default RoleRoute;
