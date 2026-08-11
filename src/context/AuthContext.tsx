import React, { createContext, useContext, useState, useEffect } from 'react';
import { User, UserRole } from '../types/index.js';

interface AuthContextType {
  user: User | null;
  token: string | null;
  loading: boolean;
  login: (email: string, role?: UserRole) => Promise<boolean>;
  register: (name: string, email: string, role?: UserRole, phone?: string) => Promise<boolean>;
  logout: () => void;
  quickDemoLogin: (role: UserRole) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(localStorage.getItem('carepulse_token'));
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function checkAuth() {
      const storedToken = localStorage.getItem('carepulse_token');
      if (storedToken) {
        try {
          const res = await fetch('/api/auth/me', {
            headers: { Authorization: `Bearer ${storedToken}` }
          });
          if (res.ok) {
            const data = await res.json();
            setUser(data.user);
            setToken(storedToken);
          } else {
            localStorage.removeItem('carepulse_token');
            setToken(null);
            setUser(null);
          }
        } catch {
          // Token verification failed or server offline
        }
      } else {
        // Default demo patient user state for instant preview experience
        quickDemoLogin('patient');
      }
      setLoading(false);
    }
    checkAuth();
  }, []);

  const login = async (email: string, role?: UserRole) => {
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, role })
      });
      if (res.ok) {
        const data = await res.json();
        setToken(data.token);
        setUser(data.user);
        localStorage.setItem('carepulse_token', data.token);
        return true;
      }
    } catch (err) {
      console.error('Login error:', err);
    }
    return false;
  };

  const register = async (name: string, email: string, role: UserRole = 'patient', phone?: string) => {
    try {
      const res = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, role, phone })
      });
      if (res.ok) {
        const data = await res.json();
        setToken(data.token);
        setUser(data.user);
        localStorage.setItem('carepulse_token', data.token);
        return true;
      }
    } catch (err) {
      console.error('Register error:', err);
    }
    return false;
  };

  const logout = () => {
    setUser(null);
    setToken(null);
    localStorage.removeItem('carepulse_token');
  };

  const quickDemoLogin = (role: UserRole) => {
    if (role === 'patient') {
      const demoUser: User = {
        id: 'u-patient-1',
        name: 'Alex Mercer',
        email: 'patient@carepulse.com',
        role: 'patient',
        phone: '+1 (555) 234-5678',
        avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=250',
        dateOfBirth: '1990-05-14',
        gender: 'Male',
        bloodGroup: 'A+',
        address: '742 Evergreen Terrace, Springfield, OR',
        medicalHistory: ['Seasonal Allergies', 'Mild Hypertension'],
        createdAt: new Date().toISOString()
      };
      setUser(demoUser);
    } else if (role === 'doctor') {
      const demoDoc: User = {
        id: 'u-doctor-1',
        name: 'Dr. Sarah Jenkins, MD',
        email: 'dr.sarah@carepulse.com',
        role: 'doctor',
        phone: '+1 (555) 987-6543',
        avatar: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80&w=300',
        createdAt: new Date().toISOString()
      };
      setUser(demoDoc);
    } else {
      const demoAdmin: User = {
        id: 'u-admin-1',
        name: 'Clinic Administrator',
        email: 'admin@carepulse.com',
        role: 'admin',
        phone: '+1 (555) 000-1122',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=250',
        createdAt: new Date().toISOString()
      };
      setUser(demoAdmin);
    }
  };

  return (
    <AuthContext.Provider value={{ user, token, loading, login, register, logout, quickDemoLogin }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within an AuthProvider');
  return context;
};
