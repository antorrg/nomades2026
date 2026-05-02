import pkg from 'jsonwebtoken';
const { sign, verify } = pkg;
import crypto from 'crypto';
import { cookies } from 'next/headers';
import { throwError } from '@/lib/configs/Errors/ErrorHandler';
import { ErrorCode } from '@/lib/configs/Errors/errorCode'; 

const EXPIRES_IN = process.env.EXPIRES_IN || '1h';
const JWT_SECRET = process.env.JWT_SECRET || 'fallback_secret_key_change_me';


export interface JwtPayload {
  userId: string;
  email: string;
  internalData: string;
  iat?: number;
  exp?: number;
  type?: string;
}

export interface SessionData {
  role: number;
  userId: string;
  email: string;
}

export class Auth {
  static Roles: Record<string, number> = Object.freeze({
    DUENO: 9,
    ADMIN: 3,
    EMPLEADO: 2,
    USUARIO: 1,
  });

  /**
   * Generates a JWT token for a user.
   * Role is masked using disguiseRole.
   */
  static generateToken(user: { id: string; email: string; role: string }, expiresIn?: string | number): string {
    const roleNum = Auth.#convertRole(user.role) as number;
    const internalData = disguiseRole(roleNum, 5);

    // Calculate expiration in seconds if a number is provided
    const jwtExpiresIn = expiresIn ?? (isNaN(Number(EXPIRES_IN)) ? EXPIRES_IN : Math.ceil(Number(EXPIRES_IN) * 3600));

    return sign(
      { userId: user.id, email: user.email, internalData },
      JWT_SECRET,
      { expiresIn: jwtExpiresIn as any }
    );
  }

  /**
   * Verifies a token and returns the decoded payload.
   * In Next.js, we can call this inside an action or middleware.
   */
  static async getSession(throwErrors: boolean = false) {
    try {
      const cookieStore = await cookies();
      const token = cookieStore.get('auth_token')?.value;

      if (!token) return null;

      const decoded = verify(token, JWT_SECRET) as unknown as JwtPayload;

      const userId = decoded.userId;
      const userRole = recoveryRole(decoded.internalData, 5);

      return {
        userId,
        userRole,
        email: decoded.email
      };
    } catch (err: any) {
      if (throwErrors) {
        if (err.name === 'TokenExpiredError') {
          throwError('Su sesión ha expirado', ErrorCode.SESSION_EXPIRED);
        }
        throwError('Token de sesión inválido', ErrorCode.SESSION_INVALID);
      }
      return null;
    }
  }

  /**
   * Simple check if current user has one of the allowed roles.
   */
  static async verifySessionAndRole(allowedRoles: number[]): Promise<SessionData> {
    const session = await Auth.getSession(true);
    if (!session) throwError('Autenticación fallida. No tiene permiso para realizar esta acción', ErrorCode.SESSION_INVALID);

    const isAllowed = allowedRoles.includes(session.userRole);

    if (!isAllowed) throwError('No tiene permiso para realizar esta acción', ErrorCode.FORBIDDEN);
    const sessionData:SessionData = {role: Auth.#convertRole(session.userRole), userId: session.userId, email: session.email}
    return sessionData;
  }

  /**
   * Helper to convert string role to number
   */
  static #convertRole(p: string | number): number {
    if (typeof p === 'number') return p;

    const key = p.trim();
    return Auth.Roles[key] ?? Auth.Roles.USUARIO;
  }

  /**
   * Roles getter for utility
   */
  static getRoleName(roleNum: number): string {
    return Object.keys(Auth.Roles).find(k => Auth.Roles[k] === roleNum) || 'USUARIO';
  }
}

// Security through obscurity: Masking the role within a random string
function disguiseRole(role: number, position: number): string {
  const generateSecret = () => crypto.randomBytes(10).toString('hex');
  const str = generateSecret();
  if (position < 0 || position >= str.length) position = 5; // Default safety

  const replacementStr = role.toString();
  return str.slice(0, position) + replacementStr + str.slice(position + 1);
}

function recoveryRole(str: string, position: number): number {
  if (position < 0 || position >= str.length) position = 5; // Default safety
  const recover = str.charAt(position);
  return parseInt(recover) || 1; // Fallback to User role
}
