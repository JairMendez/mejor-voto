import { Navigate } from "react-router-dom";
import { authService, type UserRole } from "@/lib/auth";

interface ProtectedRouteProps {
  children: React.ReactNode;
  requiredRole?: UserRole;
}

export const ProtectedRoute = ({ children, requiredRole }: ProtectedRouteProps) => {
  const isAuthenticated = authService.isAuthenticated();
  const currentUser = authService.getCurrentUser();

  // No autenticado -> redirigir a login
  if (!isAuthenticated || !currentUser) {
    return <Navigate to="/admin/login" replace />;
  }

  // Verificar rol requerido
  if (requiredRole && currentUser.role !== requiredRole) {
    // Si es admin intentando acceder a super-dashboard, redirigir a su dashboard
    if (currentUser.role === 'admin') {
      return <Navigate to="/admin/dashboard" replace />;
    }
    // Si es superadmin intentando acceder a dashboard normal, permitir
    return <>{children}</>;
  }

  return <>{children}</>;
};
