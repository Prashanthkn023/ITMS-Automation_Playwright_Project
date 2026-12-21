const env = (globalThis as typeof globalThis & {
    process?: { env?: Record<string, string | undefined> };
}).process?.env;

export const itmsLoginData = {
    messages: {
        invalidCredentials: 'invalid username and password.',
        dashboardHeading: 'INTEGRATED TRAFFIC MANAGEMENT SYSTEM',
        resetPageHeading: 'Forgot Password',
    },
    credentials: {
        username: env?.ITMS_USERNAME ?? '',
        password: env?.ITMS_PASSWORD ?? '',
    },
    testCredentials: {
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
    securityPayloads: {
        sqlInjection: "' OR '1'='1",
        xss: "<script>alert('xss')</script>",
        sanitizedXss: "<script>alert('xss')",
    },
    edgeCases: {
        longUsername: 'a'.repeat(300),
        longPassword: 'b'.repeat(300),
        paddedUsername: '   user@gctp.in   ',
        paddedPassword: '   Password123!   ',
        unicodeInput: 'தேர்வு பயனர்',
        emojiInput: 'user@gctp.in',
    },
};
