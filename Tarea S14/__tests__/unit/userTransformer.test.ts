import { formatName } from '../../src/business/user/userTransformer';

test('formatea nombre', () => {
  expect(formatName('juan')).toBe('JUAN');
});