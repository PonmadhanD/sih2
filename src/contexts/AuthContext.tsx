import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { User, UserRole } from '../types';

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
  isLoading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
    setIsLoading(false);
  }, []);

  const login = async (email: string, password: string) => {
    const mockUser: User = {
      id: '1',
      email,
      full_name: email.includes('admin') ? 'Admin User' :
                 email.includes('officer') ? 'Program Officer' :
                 email.includes('enum') ? 'Field Enumerator' : 'Beneficiary User',
      role: email.includes('admin') ? 'admin' as UserRole :
            email.includes('officer') ? 'officer' as UserRole :
            email.includes('enum') ? 'enumerator' as UserRole : 'beneficiary' as UserRole,
      language_preference: 'en',
      notifications_enabled: true,
      district: 'Sample District',
      state: 'Sample State',
      department: email.includes('officer') || email.includes('admin') ? 'Rural Development' : undefined,
    };

    localStorage.setItem('user', JSON.stringify(mockUser));
    setUser(mockUser);
  };

  const logout = () => {
    localStorage.removeItem('user');
    setUser(null);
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
