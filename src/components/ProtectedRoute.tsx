import React, { ReactNode } from 'react';
import { Navigate } from 'react-router-dom';

interface ProtectedRouteProps {
  children: ReactNode;
  requiredPermission?: string;
  requiredRole?: string;
  fallback?: ReactNode;
  redirectTo?: string;
}

// Mock authentication and authorization hooks - replace with your actual implementation
const useAuth = () => {
  // This is a mock implementation - replace with your actual auth logic
  return {
    isAuthenticated: true,
    user: {
      role: 'admin',
      permissions: ['read', 'write', 'admin']
    }
  };
};

const usePermissions = () => {
  const { user } = useAuth();
  return {
    hasPermission: (permission: string) => {
      return user?.permissions?.includes(permission) || false;
    },
    hasRole: (role: string) => {
      return user?.role === role;
    }
  };
};

const ProtectedRoute: React.FC<ProtectedRouteProps> = ({
  children,
  requiredPermission,
  requiredRole,
  fallback = <div>Access denied</div>,
  redirectTo = '/login'
}): React.ReactElement | null => {
  const { isAuthenticated } = useAuth();
  const { hasPermission, hasRole } = usePermissions();

  if (!isAuthenticated) {
    return <Navigate to={redirectTo} replace />;
  }

  if (requiredPermission && !hasPermission(requiredPermission)) {
    return fallback as React.ReactElement;
  }

  if (requiredRole && !hasRole(requiredRole)) {
    return fallback as React.ReactElement;
  }

  return <>{children}</>;
};

export default ProtectedRoute;