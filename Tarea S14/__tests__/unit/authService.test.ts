import { login } from '../../src/business/auth/authService';

test('login exitoso', async () => {
  const res = await login('admin','1234');
  expect(res.token).toBeDefined();
});