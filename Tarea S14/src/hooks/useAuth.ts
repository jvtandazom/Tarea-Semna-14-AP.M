import { useState } from 'react';
import { login } from '../business/auth/authService';

export const useAuth = () => {
  const [user, setUser] = useState(null);

  const handleLogin = async (u: string, p: string) => {
    const res = await login(u, p);
    setUser(res.user);
  };

  return { user, handleLogin };
};