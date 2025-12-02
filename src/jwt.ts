import jwt from 'jsonwebtoken';

export interface JwtPayload {
  userId: string;
  email: string;
}

export function generateToken(payload: JwtPayload, secret?: string): string {
  const jwtSecret = secret || process.env.JWT_SECRET || 'default-secret-change-me';
  return jwt.sign(payload, jwtSecret, { expiresIn: '7d' });
}

export function verifyToken(token: string, secret?: string): JwtPayload {
  const jwtSecret = secret || process.env.JWT_SECRET || 'default-secret-change-me';
  return jwt.verify(token, jwtSecret) as JwtPayload;
}
