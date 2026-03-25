import React from 'react';
import { render, fireEvent } from '@testing-library/react-native';
import { LoginScreen } from '../../src/screens/LoginScreen';

test('flujo login', () => {
  const { getByText } = render(<LoginScreen />);
  fireEvent.press(getByText('Login'));
});