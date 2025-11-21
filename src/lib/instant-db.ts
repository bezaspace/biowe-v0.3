'use client';

import { init } from '@instantdb/react';

const APP_ID = process.env.NEXT_PUBLIC_INSTANT_APP_ID;

if (!APP_ID) {
  console.error('❌ NEXT_PUBLIC_INSTANT_APP_ID environment variable is required');
  throw new Error('NEXT_PUBLIC_INSTANT_APP_ID is required');
}

// Initialize InstantDB without schema for now
const db = init({ 
  appId: APP_ID, 
  // Enable dev tool for development
  devtool: process.env.NODE_ENV === 'development',
});

export { db };