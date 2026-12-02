import { useState } from 'react';
import { AuthContext } from './authState';

function getStoredUser() {
  try {
    const storedUser = localStorage.getItem('auth-user');
    return storedUser ? JSON.parse(storedUser) : null;
  } catch (error) {
    console.error('Unable to restore the saved sign-in.', error);
    localStorage.removeItem('auth-user');
    localStorage.removeItem('token');
    return null;
  }
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(getStoredUser);
  const loading = false;

  const login = (userData, token) => {
    localStorage.setItem('token', token);
    localStorage.setItem('auth-user', JSON.stringify(userData));
    setUser(userData);
  };

  const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('auth-user');
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}
