import { adminDB } from '@/lib/instant-admin';

export async function isAdmin(uid: string): Promise<boolean> {
  try {
    // Check if user has admin privileges by querying profiles
    const result = await adminDB.query({
      profiles: {
        $: {
          where: {
            uid: uid,
            isAdmin: true,
          },
        },
      },
    });

    const profiles = (result as any).profiles || [];
    return profiles.length > 0;
  } catch (error) {
    console.error('Error checking admin status:', error);
    return false;
  }
}
