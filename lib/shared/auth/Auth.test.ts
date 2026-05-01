import { describe, it, expect, vi, beforeEach } from 'vitest';
import { Auth } from './Auth';
import pkg from 'jsonwebtoken';
const { verify } = pkg;

// Mock next/headers
vi.mock('next/headers', () => ({
  cookies: vi.fn(),
}));

import { cookies } from 'next/headers';

describe('Auth Class - Next.js Implementation', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  describe('generateToken', () => {
    it('should generate a valid JWT string', () => {
      const user = { id: '123', email: 'test@example.com', role: 'ADMIN' };
      const token = Auth.generateToken(user);
      expect(typeof token).toBe('string');
      expect(token.split('.').length).toBe(3);
    });
  });

  describe('getSession', () => {
    it('should return null if no cookie is present', async () => {
      (cookies as any).mockResolvedValue({
        get: () => undefined,
      });

      const session = await Auth.getSession();
      expect(session).toBeNull();
    });

    it('should return user info if valid token is in cookies', async () => {
      const user = { id: '123', email: 'test@example.com', role: 'ADMIN' };
      const token = Auth.generateToken(user);

      (cookies as any).mockResolvedValue({
        get: (name: string) => name === 'auth_token' ? { value: token } : undefined,
      });

      const session = await Auth.getSession();
      expect(session).not.toBeNull();
      expect(session?.userId).toBe('123');
      expect(session?.userRole).toBe(3); // Admin role
      expect(session?.email).toBe('test@example.com');
    });

    it('should return null if token is invalid', async () => {
      (cookies as any).mockResolvedValue({
        get: () => ({ value: 'invalid-token' }),
      });

      const session = await Auth.getSession();
      expect(session).toBeNull();
    });
  });

  describe('verifySessionAndRole', () => {
    it('should return true if user has allowed role', async () => {
      const user = { id: '123', email: 'test@example.com', role: 'ADMIN' };
      const token = Auth.generateToken(user);

      (cookies as any).mockResolvedValue({
        get: () => ({ value: token }),
      });

      const isAllowed = await Auth.verifySessionAndRole([3, 9]); // Admin or SuperAdmin
      expect(isAllowed).toBe(true);
    });

    it('should return false if user role is not allowed', async () => {
      const user = { id: '123', email: 'test@example.com', role: 'USUARIO' };
      const token = Auth.generateToken(user);

      (cookies as any).mockResolvedValue({
        get: () => ({ value: token }),
      });

      const isAllowed = await Auth.verifySessionAndRole([3, 9]); // Only Admin or SuperAdmin
      expect(isAllowed).toBe(false);
    });
  });
});
