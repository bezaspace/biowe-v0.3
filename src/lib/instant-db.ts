'use client';

import { init } from '@instantdb/react';
import schema from '../../instant.schema';

const APP_ID = process.env.NEXT_PUBLIC_INSTANT_APP_ID;

if (!APP_ID) {
  console.error('❌ NEXT_PUBLIC_INSTANT_APP_ID environment variable is required');
  throw new Error('NEXT_PUBLIC_INSTANT_APP_ID is required');
}

// Initialize InstantDB with schema for type safety
const db = init({ 
  appId: APP_ID, 
  schema,
  // Enable dev tool for development
  devtool: process.env.NODE_ENV === 'development',
  // Enable verbose logging for debugging
  verbose: process.env.NODE_ENV === 'development',
  // Cache limit for offline queries
  queryCacheLimit: 50,
});

export { db };
export type { AppSchema } from '../../instant.schema';