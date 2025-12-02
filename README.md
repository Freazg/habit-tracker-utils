# @freazg/habit-tracker-utils

Utility functions for Habit Tracker application.

## Installation
```bash
npm install @freazg/habit-tracker-utils
```

## Usage

### Password Hashing
```typescript
import { hashPassword, comparePassword } from '@freazg/habit-tracker-utils';

const hash = await hashPassword('mypassword');
const isValid = await comparePassword('mypassword', hash);
```

### JWT Tokens
```typescript
import { generateToken, verifyToken } from '@freazg/habit-tracker-utils';

const token = generateToken({ userId: '123', email: 'user@example.com' });
const payload = verifyToken(token);
```

## API

### `hashPassword(password: string): Promise<string>`
Hashes password using bcrypt (10 rounds).

### `comparePassword(password: string, hash: string): Promise<boolean>`
Compares password with hash.

### `generateToken(payload: JwtPayload, secret?: string): string`
Generates JWT token (expires in 7 days).

### `verifyToken(token: string, secret?: string): JwtPayload`
Verifies and decodes JWT token.

## License

MIT
