import { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext(null);

const REGISTERED_USERS_KEY = 'farmer_marketplace_registered_users';

function getRegisteredUsers() {
  try {
    const stored = localStorage.getItem(REGISTERED_USERS_KEY);
    return stored ? JSON.parse(stored) : [];
  } catch {
    return [];
  }
}

function saveRegisteredUsers(users) {
  localStorage.setItem(REGISTERED_USERS_KEY, JSON.stringify(users));
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const stored = localStorage.getItem('farmer_marketplace_user');
    if (stored) {
      try {
        setUser(JSON.parse(stored));
      } catch (e) {
        localStorage.removeItem('farmer_marketplace_user');
      }
    }
    setLoading(false);
  }, []);

  const register = (name, email, password, role) => {
    const users = getRegisteredUsers();
    if (users.some((u) => u.email.toLowerCase() === email.toLowerCase())) {
      return { success: false, error: 'Email already registered' };
    }
    const newUser = {
      id: `user-${Date.now()}`,
      name,
      email: email.toLowerCase(),
      password,
      role,
      enabled: true,
    };
    users.push(newUser);
    saveRegisteredUsers(users);
    return { success: true };
  };

  const login = (role, email, password, name) => {
    const users = getRegisteredUsers();
    const emailLower = (email || '').toLowerCase();

    const found = users.find(
      (u) =>
        u.email.toLowerCase() === emailLower &&
        u.password === password &&
        u.role === role
    );

    if (found) {
      const mockUser = {
        id: found.id,
        name: found.name,
        email: found.email,
        role: found.role,
        enabled: found.enabled,
      };
      setUser(mockUser);
      localStorage.setItem('farmer_marketplace_user', JSON.stringify(mockUser));
      return { success: true };
    }
    return { success: false, error: 'Invalid email or password' };
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('farmer_marketplace_user');
  };

  const isAdmin = () => user?.role === 'admin';
  const isFarmer = () => user?.role === 'farmer';
  const isBuyer = () => user?.role === 'buyer';

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout, isAdmin, isFarmer, isBuyer }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
}
