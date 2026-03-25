import React from 'react';
import { Button } from 'react-native';

export const LoginForm = ({ onLogin }: any) => {
  return <Button title="Login" onPress={() => onLogin("admin","1234")} />;
};