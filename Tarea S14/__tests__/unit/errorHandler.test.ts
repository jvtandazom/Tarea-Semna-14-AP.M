import { handleError } from '../../src/business/errors/errorHandler';

test('manejo error', () => {
  expect(handleError(new Error('fail'))).toBe('fail');
});