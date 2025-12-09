import { createContext, useContext, useState, useEffect } from 'react';
import type { ReactNode } from 'react';
import type { User } from '../types';
import { storage } from '../utils/storage';

interface AuthContextType {
  user: User | null;
  login: (username: string, password: string) => boolean;
  logout: () => void;
  isAuthenticated: boolean;
  refreshUser: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    // Load user from storage on mount
    const savedUser = storage.getUser();
    if (savedUser) {
      setUser(savedUser);
    } else {
      // Initialize with default user for demo
      const defaultUser: User = {
        id: '1',
        username: 'aaa',
        companyName: 'aaa',
        registrationNumber: '16017731008',
        vatNumber: '01773134',
        contactPerson: 'bbb',
        email: 'itservice9241@gmail.com',
        phone: '16017731008',
        address: '1 Verguleasa satCăzăneşti',
      };
      storage.saveUser(defaultUser);
      setUser(defaultUser);
    }
  }, []);

  const login = (username: string, _password: string): boolean => {
    // Mock login - accept any credentials for demo
    const existingUser = storage.getUser();
    if (existingUser) {
      setUser(existingUser);
      return true;
    }
    
    // Create default user if none exists
    const defaultUser: User = {
      id: '1',
      username: username || 'aaa',
      companyName: username || 'aaa',
      registrationNumber: '16017731008',
      vatNumber: '01773134',
      contactPerson: 'bbb',
      email: 'itservice9241@gmail.com',
      phone: '16017731008',
      address: '1 Verguleasa satCăzăneşti',
    };
    storage.saveUser(defaultUser);
    setUser(defaultUser);
    return true;
  };

  const logout = () => {
    setUser(null);
  };

  const refreshUser = () => {
    const savedUser = storage.getUser();
    if (savedUser) {
      setUser(savedUser);
    }
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, isAuthenticated: !!user, refreshUser }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

