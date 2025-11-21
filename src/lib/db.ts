import { init } from '@instantdb/react';

// Initialize InstantDB
const APP_ID = process.env.NEXT_PUBLIC_INSTANT_APP_ID!;

export const db = init({ 
  appId: APP_ID,
});

// Export auth and room helpers
export const auth = db.auth;
export const room = db.room;
