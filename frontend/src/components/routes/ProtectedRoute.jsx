import { useContext } from 'react';
import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { AuthContext } from '../../context/authState';

// ProtectedRoute checks authentication and role.
// requiredRole can be 'merchant' or 'customer'. If omitted, any authenticated user is allowed.
const ProtectedRoute = ({ requiredRole }) => {
  const { user, loading } = useContext(AuthContext);
  const location = useLocation();

  if (loading) {
    // You could render a spinner here.
    return <div>Loading...</div>;
  }

  // Not authenticated → redirect to appropriate login page
  if (!user) {
    const loginPath = requiredRole === 'merchant' ? '/merchant/login' : '/login';
    return <Navigate to={loginPath} state={{ from: location }} replace />;
  }

  // Role mismatch → redirect to home of proper role
  if (requiredRole && user.role !== requiredRole) {
    const redirectPath = user.role === 'merchant' ? '/merchant/dashboard' : '/';
    return <Navigate to={redirectPath} replace />;
  }

  // All good – render nested routes
  return <Outlet />;
};

export default ProtectedRoute;
