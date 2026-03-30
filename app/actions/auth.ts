'use server';

import { db } from '@/lib/db';
import { users, activity_logs } from '@/lib/db/schema';
import { eq } from 'drizzle-orm';
import { hash, compare } from 'bcryptjs';
import { auth } from '@/auth';
import { signIn as authSignIn, signOut as authSignOut } from 'next-auth/react';

export async function signUpUser(email: string, password: string, name: string) {
  try {
    // Check if user exists
    const existingUser = await db
      .select()
      .from(users)
      .where(eq(users.email, email))
      .limit(1);

    if (existingUser.length > 0) {
      return { error: 'Email already registered' };
    }

    // Hash password
    const passwordHash = await hash(password, 10);

    // Create user
    const result = await db
      .insert(users)
      .values({
        email,
        name: name || null,
        password_hash: passwordHash,
        role: 'user',
      })
      .returning();

    const newUser = result[0];

    // Log signup
    if (newUser?.id) {
      await db.insert(activity_logs).values({
        user_id: newUser.id,
        action: 'auth.signup',
        resource_type: 'auth',
        metadata: { email, timestamp: new Date().toISOString() },
      });
    }

    return {
      success: true,
      message: 'Account created successfully',
      user: {
        id: newUser.id,
        email: newUser.email,
        name: newUser.name,
      },
    };
  } catch (error) {
    console.error('[Auth] Signup error:', error);
    return {
      error: error instanceof Error ? error.message : 'Failed to create account',
    };
  }
}

export async function updateUserProfile(userId: string, data: { name?: string; email?: string }) {
  try {
    const session = await auth();
    if (!session?.user || session.user.id !== userId) {
      return { error: 'Unauthorized' };
    }

    const updateData: any = {};
    if (data.name) updateData.name = data.name;
    if (data.email) updateData.email = data.email;

    const updated = await db
      .update(users)
      .set({ ...updateData, updated_at: new Date() })
      .where(eq(users.id, userId))
      .returning();

    return {
      success: true,
      user: {
        id: updated[0].id,
        email: updated[0].email,
        name: updated[0].name,
      },
    };
  } catch (error) {
    console.error('[Auth] Update profile error:', error);
    return { error: 'Failed to update profile' };
  }
}

export async function getUserById(userId: string) {
  try {
    const user = await db
      .select()
      .from(users)
      .where(eq(users.id, userId))
      .limit(1);

    if (!user.length) {
      return { error: 'User not found' };
    }

    const { password_hash, ...userWithoutPassword } = user[0];
    return { success: true, user: userWithoutPassword };
  } catch (error) {
    console.error('[Auth] Get user error:', error);
    return { error: 'Failed to fetch user' };
  }
}

export async function changePassword(userId: string, oldPassword: string, newPassword: string) {
  try {
    const session = await auth();
    if (!session?.user || session.user.id !== userId) {
      return { error: 'Unauthorized' };
    }

    const user = await db
      .select()
      .from(users)
      .where(eq(users.id, userId))
      .limit(1);

    if (!user.length || !user[0].password_hash) {
      return { error: 'User not found' };
    }

    const isPasswordValid = await compare(oldPassword, user[0].password_hash);

    if (!isPasswordValid) {
      return { error: 'Current password is incorrect' };
    }

    const newPasswordHash = await hash(newPassword, 10);

    await db
      .update(users)
      .set({ password_hash: newPasswordHash, updated_at: new Date() })
      .where(eq(users.id, userId));

    return { success: true, message: 'Password changed successfully' };
  } catch (error) {
    console.error('[Auth] Change password error:', error);
    return { error: 'Failed to change password' };
  }
}

