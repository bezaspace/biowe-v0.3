import { init } from '@instantdb/admin';
import schema from '../../instant.schema';

// Admin SDK configuration for server-side operations
const APP_ID = process.env.NEXT_PUBLIC_INSTANT_APP_ID;
const ADMIN_TOKEN = process.env.INSTANT_APP_ADMIN_TOKEN;

// Validate required environment variables
if (!APP_ID) {
  throw new Error('NEXT_PUBLIC_INSTANT_APP_ID environment variable is required');
}

if (!ADMIN_TOKEN) {
  throw new Error('INSTANT_APP_ADMIN_TOKEN environment variable is required for admin operations');
}

// Initialize admin SDK
export const adminDB = init({
  appId: APP_ID,
  adminToken: ADMIN_TOKEN,
  schema,
});

// Export types for use in API routes
export type { AppSchema } from '../../instant.schema';