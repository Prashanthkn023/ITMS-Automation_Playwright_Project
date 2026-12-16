
const env = (globalThis as typeof globalThis & {
  process?: { env?: Record<string, string | undefined> };
}).process?.env;

export const loginTestData = {
  validLogin: {
    username: env?.ITMS_USERNAME || '',
    password: env?.ITMS_PASSWORD || '',
  },

  blankUsername: {
    username: '',
    password: 'TestPassword123!',
  },

  blankPassword: {
    username: 'invalid_test_user',
    password: '',
  },

  invalidCredentials: {
    username: 'invalid_test_user',
    password: 'WrongPassword123!',
  },

  specialCharacters: {
    username: 'test@#$%',
    password: 'Test@#$123',
  },

  longUsername: {
    username: 'A'.repeat(256),
    password: 'TestPassword123!',
  },

  longPassword: {
    username: 'invalid_test_user',
    password: 'A'.repeat(256),
  },

  unicodeInput: {
    username: 'சோதனை பயனர்',
    password: 'TestPassword123!',
  },
};
