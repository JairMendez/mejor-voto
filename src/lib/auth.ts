// Sistema de autenticación centralizado
export type UserRole = 'admin' | 'superadmin';

export interface AuthUser {
  username: string;
  role: UserRole;
  displayName: string;
}

interface Credentials {
  username: string;
  password: string;
  role: UserRole;
  displayName: string;
}

// Base de datos de usuarios (en producción, esto vendría de un backend)
const USERS: Credentials[] = [
  {
    username: 'admin',
    password: 'admin123',
    role: 'admin',
    displayName: 'Administrador Normal'
  },
  {
    username: 'super',
    password: 'super123',
    role: 'superadmin',
    displayName: 'Super Administrador'
  }
];

export const authService = {
  // Autenticar usuario
  login(username: string, password: string): AuthUser | null {
    const user = USERS.find(
      u => u.username === username && u.password === password
    );
    
    if (!user) return null;
    
    const authUser: AuthUser = {
      username: user.username,
      role: user.role,
      displayName: user.displayName
    };
    
    // Guardar en localStorage
    localStorage.setItem('auth_user', JSON.stringify(authUser));
    localStorage.setItem('admin_authenticated', 'true');
    
    return authUser;
  },
  
  // Obtener usuario actual
  getCurrentUser(): AuthUser | null {
    const stored = localStorage.getItem('auth_user');
    if (!stored) return null;
    return JSON.parse(stored);
  },
  
  // Verificar si está autenticado
  isAuthenticated(): boolean {
    return localStorage.getItem('admin_authenticated') === 'true';
  },
  
  // Verificar rol
  hasRole(role: UserRole): boolean {
    const user = this.getCurrentUser();
    return user?.role === role;
  },
  
  // Cerrar sesión
  logout(): void {
    localStorage.removeItem('auth_user');
    localStorage.removeItem('admin_authenticated');
  }
};