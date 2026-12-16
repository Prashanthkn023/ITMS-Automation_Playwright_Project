const env = (globalThis as typeof globalThis & {
    process?: { env?: Record<string, string | undefined> };
}).process?.env;

export const itmsLoginData = {
    messages: {
        invalidCredentials: 'invalid username and password.',
        // TODO: Confirm the dashboard heading after valid credentials are available.
        dashboardHeading: '',
        resetPageHeading: 'Forgot Password',
    },
    credentials: {
        username: env?.ITMS_USERNAME ?? '',
        password: env?.ITMS_PASSWORD ?? '',
    },
    empty: {
        username: '',
        password: '',
    },
    // Derived from the configured account so no real credential is hardcoded.
    wrongPasswordFor: (password: string): string => `${password}!invalid`,
    wrongUsernameFor: (username: string): string => `invalid-${username}`,
    negative: {
        malformedUsernames: ['user@', 'plainusername', 'user@@gctp.in', 'user name@gctp.in'],
        shortPasswords: ['123', 'a', '   '],
    },
    edgeCases: {
        longUsername: 'a'.repeat(300),
        longPassword: 'b'.repeat(300),
        paddedUsername: '   user@gctp.in   ',
        paddedPassword: '   Password123!   ',
        unicodeInput: 'தேர்வு பயனர்',
        emojiInput: '🔑user@gctp.in',
    },
};
