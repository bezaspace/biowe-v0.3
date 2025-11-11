import { id } from '@instantdb/admin';
import { adminDB } from '../src/lib/instant-admin';
import { hashPassword } from '../src/lib/auth';

async function createFirstAdmin() {
  try {
    console.log('🚀 Creating first admin user...');
    
    const adminEmail = process.env.FIRST_ADMIN_EMAIL || 'admin@biowe.com';
    const adminPassword = process.env.FIRST_ADMIN_PASSWORD || 'admin123456';
    const adminName = process.env.FIRST_ADMIN_NAME || 'BioWe Admin';

    // Check if admin already exists
    const existingAdmin = await adminDB.query({
      profiles: {
        $: {
          where: { email: adminEmail }
        }
      }
    });

    const profiles = (existingAdmin as any).profiles || [];
    if (profiles.length > 0) {
      console.log('⚠️  Admin user already exists:', adminEmail);
      return;
    }

    // Hash the admin password
    const hashedPassword = await hashPassword(adminPassword);
    const adminUid = `admin_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;

    // Create admin user
    await adminDB.transact([
      adminDB.tx.profiles[id()].update({
        uid: adminUid,
        email: adminEmail,
        password: hashedPassword,
        displayName: adminName,
        isAdmin: true,
        isEmailVerified: true,
        createdAt: Date.now(),
        lastLoginAt: Date.now()
      })
    ]);

    console.log('✅ First admin user created successfully!');
    console.log(`📧 Email: ${adminEmail}`);
    console.log(`🔑 Password: ${adminPassword}`);
    console.log(`👤 Name: ${adminName}`);
    console.log('');
    console.log('🔐 Admin privileges: Full access to admin dashboard');
    console.log('🛡️  Security: This user can promote/demote other users');
    console.log('');
    console.log('⚠️  IMPORTANT: Please change the default password in production!');
    console.log('💡 Set environment variables: FIRST_ADMIN_EMAIL, FIRST_ADMIN_PASSWORD, FIRST_ADMIN_NAME');

  } catch (error) {
    console.error('❌ Error creating first admin user:', error);
    process.exit(1);
  }
}

// Run the script
createFirstAdmin();