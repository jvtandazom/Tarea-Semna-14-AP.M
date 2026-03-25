import React from 'react';
import { View } from 'react-native';
import { LoginForm } from '../components/LoginForm';
import { useAuth } from '../hooks/useAuth';

export const LoginScreen = () => {
  const { handleLogin } = useAuth();
  return (
    <View>
      <LoginForm onLogin={handleLogin} />
    </View>
  );
};