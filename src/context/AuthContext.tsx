"use client";

import { createContext, useContext, useState, useEffect } from 'react';

interface User {
  id: string;
  name: string;
  email: string;
  role?: 'customer' | 'admin' | 'manager' | 'owner';
  points: number;
  createdAt: string;
  orders?: any[];
}

interface AuthContextType {
  user: User | null;
  login: (userData: User) => void;
  logout: () => void;
  refreshUser: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType>({
  user: null,
  login: () => {},
  logout: () => {},
  refreshUser: async () => {},
});

export function AuthProvider({ children, initialUser = null }: { children: React.ReactNode, initialUser?: User | null }) {
  const [user, setUser] = useState<User | null>(initialUser);

  const login = (userData: User) => {
    setUser(userData);
  };

  const logout = () => {
    setUser(null);
    import('@/actions/auth').then(m => m.logoutUserAction().then(() => {
      window.location.href = '/';
    }));
  };

  const refreshUser = async () => {
    const m = await import('@/actions/auth');
    const updatedUser = await m.getAuthSession();
    if (updatedUser) {
      setUser(updatedUser as unknown as User);
    }
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, refreshUser }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
