import { id } from '@instantdb/admin';
import { adminDB } from '@/lib/instant-admin';

export async function isAdmin(uid: string): Promise<boolean> {
  try {
    // Check if user has admin privileges by querying profiles
    const result = await adminDB.query({
      profiles: {
        $: {
          where: { 
            uid: uid,
            isAdmin: true 
          }
        }
      }
    });
    
    const profiles = (result as any).profiles || [];
    return profiles.length > 0;
  } catch (error) {
    console.error('Error checking admin status:', error);
    return false;
  }
}

// Function to set admin status for a user
export async function setUserAdminStatus(uid: string, isAdmin: boolean): Promise<void> {
  try {
    // First, try to find existing profile
    const existingProfile = await adminDB.query({
      profiles: {
        $: {
          where: { uid: uid }
        }
      }
    });
    
    const profiles = (existingProfile as any).profiles || [];
    
    if (profiles.length > 0) {
      // Update existing profile
      const profile = profiles[0];
      await adminDB.transact([
        adminDB.tx.profiles[profile.id].update({ isAdmin })
      ]);
    } else {
      // Create new profile with admin status
      const profileId = id();
      await adminDB.transact([
        adminDB.tx.profiles[profileId].update({
          id: profileId,
          uid,
          isAdmin,
          createdAt: Date.now()
        })
      ]);
    }
  } catch (error) {
    console.error('Error setting admin status:', error);
    throw error;
  }
}
