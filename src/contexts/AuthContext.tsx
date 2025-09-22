import React, { createContext, useContext, useState, useEffect } from 'react';

export type UserRole = 'admin' | 'registrar' | 'faculty' | 'student' | 'accountant' | 'guest';

export interface User {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  avatar?: string;
  department?: string;
}

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<boolean>;
  logout: () => void;
  isLoading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const mockUsers: Record<string, User> = {
  'admin@university.edu': {
    id: '1',
    email: 'admin@university.edu',
    name: 'John Admin',
    role: 'admin',
    avatar: 'https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?w=100&h=100&fit=crop&crop=face'
  },
  'registrar@university.edu': {
    id: '2',
    email: 'registrar@university.edu',
    name: 'Sarah Registrar',
    role: 'registrar',
    avatar: 'https://images.pexels.com/photos/3760263/pexels-photo-3760263.jpeg?w=100&h=100&fit=crop&crop=face'
  },
  'faculty@university.edu': {
    id: '3',
    email: 'faculty@university.edu',
    name: 'Dr. Michael Faculty',
    role: 'faculty',
    department: 'Computer Science',
    avatar: 'https://images.pexels.com/photos/2182970/pexels-photo-2182970.jpeg?w=100&h=100&fit=crop&crop=face'
  },
  'student@university.edu': {
    id: '4',
    email: 'student@university.edu',
    name: 'Emma Student',
    role: 'student',
    department: 'Computer Science',
    avatar: 'https://images.pexels.com/photos/3992656/pexels-photo-3992656.jpeg?w=100&h=100&fit=crop&crop=face'
  },
  'accountant@university.edu': {
    id: '5',
    email: 'accountant@university.edu',
    name: 'David Accountant',
    role: 'accountant',
    avatar: 'https://images.pexels.com/photos/2379005/pexels-photo-2379005.jpeg?w=100&h=100&fit=crop&crop=face'
  }
};

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Check for stored user session
    const storedUser = localStorage.getItem('ums-user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
    setIsLoading(false);
  }, []);

  const login = async (email: string, password: string): Promise<boolean> => {
    setIsLoading(true);
    
    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    const mockUser = mockUsers[email];
    if (mockUser && password === 'password') {
      setUser(mockUser);
      localStorage.setItem('ums-user', JSON.stringify(mockUser));
      setIsLoading(false);
      return true;
    }
    
    setIsLoading(false);
    return false;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('ums-user');
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, isLoading }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}