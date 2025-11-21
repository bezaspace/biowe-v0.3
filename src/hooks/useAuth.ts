'use client';

import { db } from '@/lib/db';
import { useMemo } from 'react';

// Simple auth hook that uses InstantDB's native auth
export function useAuth() {
  const { user, isLoading, error } = db.useAuth();
  
  // Get user profile to check admin status
  const { data } = db.useQuery({
    profiles: {
      $: {
        where: { uid: user?.id }
      }
    }
  });

  const userProfile = data?.profiles?.[0];
  
  const enhancedUser = useMemo(() => user ? {
    ...user,
    isAdmin: userProfile?.isAdmin || false,
    displayName: userProfile?.displayName || user.email,
  } : null, [user, userProfile]);

  return {
    user: enhancedUser,
    isLoading,
    error,
    signOut: () => db.auth.signOut(),
    getIdToken: async () => user?.id || null,
  };
}
