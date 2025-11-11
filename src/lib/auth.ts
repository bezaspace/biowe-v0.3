import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';
import { cookies } from 'next/headers';
import { id } from '@instantdb/admin';
import { adminDB } from './instant-admin';

const JWT_SECRET = process.env.JWT_SECRET || 'your-super-secret-jwt-key-change-in-production';
const JWT_EXPIRES_IN = '7d'; // 7 days
const SALT_ROUNDS = 12;

export interface AuthUser {
  uid: string;
  email: string;
  displayName: string;
  isAdmin: boolean;
}

export interface JWTPayload extends AuthUser {
  iat: number;
  exp: number;
}

// Password utilities
export const hashPassword = async (password: string): Promise<string> => {
  return await bcrypt.hash(password, SALT_ROUNDS);
};

export const verifyPassword = async (password: string, hash: string): Promise<boolean> => {
  return await bcrypt.compare(password, hash);
};

// JWT utilities
export const generateToken = (user: AuthUser): string => {
  return jwt.sign(
    {
      uid: user.uid,
      email: user.email,
      displayName: user.displayName,
      isAdmin: user.isAdmin,
    },
    JWT_SECRET,
    { expiresIn: JWT_EXPIRES_IN }
  );
};

export const verifyToken = (token: string): JWTPayload | null => {
  try {
    return jwt.verify(token, JWT_SECRET) as JWTPayload;
  } catch (error) {
    console.error('Token verification failed:', error);
    return null;
  }
};

// Cookie utilities
export const setAuthCookie = async (token: string) => {
  const cookieStore = await cookies();
  cookieStore.set({
    name: 'auth-token',
    value: token,
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'strict',
    maxAge: 7 * 24 * 60 * 60, // 7 days
    path: '/',
  });
};

export const getAuthCookie = async (): Promise<string | null> => {
  const cookieStore = await cookies();
  return cookieStore.get('auth-token')?.value || null;
};

export const clearAuthCookie = async () => {
  const cookieStore = await cookies();
  cookieStore.set({
    name: 'auth-token',
    value: '',
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'strict',
    maxAge: 0, // Expire immediately
    path: '/',
  });
};

// Database utilities
export const findUserByEmail = async (email: string) => {
  const result = await adminDB.query({
    profiles: {
      $: {
        where: { email: email }
      }
    }
  });
  
  const profiles = (result as any).profiles || [];
  return profiles.length > 0 ? profiles[0] : null;
};

export const findUserByUid = async (uid: string) => {
  const result = await adminDB.query({
    profiles: {
      $: {
        where: { uid: uid }
      }
    }
  });
  
  const profiles = (result as any).profiles || [];
  return profiles.length > 0 ? profiles[0] : null;
};

export const createUser = async (email: string, password: string, displayName: string, isAdmin: boolean = false) => {
  const hashedPassword = await hashPassword(password);
  const uid = `user_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
  
  const userId = await adminDB.transact([
    adminDB.tx.profiles[id()].update({
      uid,
      email,
      password: hashedPassword,
      displayName,
      isAdmin,
      isEmailVerified: true, // For demo purposes, skip email verification
      createdAt: Date.now(),
      lastLoginAt: Date.now()
    })
  ]);
  
  return {
    uid,
    email,
    displayName,
    isAdmin
  };
};

export const updateUserLastLogin = async (uid: string) => {
  const user = await findUserByUid(uid);
  if (user) {
    await adminDB.transact([
      adminDB.tx.profiles[user.id].update({
        lastLoginAt: Date.now()
      })
    ]);
  }
};

export const updateUserAdminStatus = async (uid: string, isAdmin: boolean) => {
  const user = await findUserByUid(uid);
  if (user) {
    await adminDB.transact([
      adminDB.tx.profiles[user.id].update({ isAdmin })
    ]);
    return true;
  }
  return false;
};

// Get all users for admin panel
export const getAllUsers = async () => {
  const result = await adminDB.query({
    profiles: {}
  });
  
  const profiles = (result as any).profiles || [];
  return profiles.map((profile: any) => ({
    id: profile.id,
    uid: profile.uid,
    email: profile.email,
    displayName: profile.displayName,
    isAdmin: profile.isAdmin,
    createdAt: profile.createdAt,
    lastLoginAt: profile.lastLoginAt
  }));
};

// Auth middleware helper
export const getCurrentUser = async (): Promise<AuthUser | null> => {
  const token = await getAuthCookie();
  if (!token) return null;
  
  const payload = verifyToken(token);
  if (!payload) return null;
  
  // Verify user still exists in database
  const user = await findUserByUid(payload.uid);
  if (!user) return null;
  
  return {
    uid: user.uid,
    email: user.email,
    displayName: user.displayName,
    isAdmin: user.isAdmin
  };
};

// Check if user is admin
export const requireAdmin = async (): Promise<AuthUser | null> => {
  const user = await getCurrentUser();
  if (!user || !user.isAdmin) {
    return null;
  }
  return user;
};