/**
 * Firebase to InstantDB Migration Utility
 * 
 * This script helps migrate data from Firebase Firestore to InstantDB.
 * Run this script after setting up your InstantDB app and configuring environment variables.
 */

import { initializeApp, getApps } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';
import { getAuth as getFirebaseAuth } from 'firebase/auth';

// InstantDB Admin SDK
import { init as initInstantDB } from '@instantdb/admin';
import schema from '../instant.schema';

// Firebase configuration
const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
  measurementId: process.env.NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID
};

// InstantDB configuration
const INSTANT_APP_ID = process.env.NEXT_PUBLIC_INSTANT_APP_ID;
const INSTANT_ADMIN_TOKEN = process.env.INSTANT_APP_ADMIN_TOKEN;

if (!INSTANT_APP_ID || !INSTANT_ADMIN_TOKEN) {
  console.error('❌ Missing InstantDB environment variables');
  process.exit(1);
}

// Initialize Firebase Admin (if needed for server-side operations)
let firebaseApp: any = null;
let firestore: any = null;
let firebaseAuth: any = null;

if (getApps().length === 0) {
  console.log('Initializing Firebase...');
  firebaseApp = initializeApp(firebaseConfig);
  firestore = getFirestore(firebaseApp);
  firebaseAuth = getFirebaseAuth(firebaseApp);
}

// Initialize InstantDB Admin
console.log('Initializing InstantDB Admin...');
const instantDB = initInstantDB({
  appId: INSTANT_APP_ID,
  adminToken: INSTANT_ADMIN_TOKEN,
  schema,
});

/**
 * Migration Functions
 */

// Migrate products from Firebase to InstantDB
async function migrateProducts() {
  console.log('🗂️ Migrating products...');
  
  try {
    // Fetch products from Firebase
    const productsSnapshot = await firestore.collection('products').get();
    const products = productsSnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data(),
    }));

    console.log(`Found ${products.length} products to migrate`);

    // Transform and migrate each product
    const transactions = products.map(product => {
      const transformedProduct = {
        name: product.name,
        description: product.description,
        price: product.price,
        imageSrc: product.imageSrc,
        imageAlt: product.imageAlt,
        dataAiHint: product.dataAiHint || '',
        rating: product.rating || 0,
        reviewCount: product.reviewCount || 0,
        availability: product.availability || 'In Stock',
        features: product.features || [],
        howToUse: product.howToUse || [],
        ingredients: product.ingredients || '',
        safetyInfo: product.safetyInfo || '',
        createdAt: Date.now(),
        isActive: true,
      };

      return instantDB.tx.products[product.id].update(transformedProduct);
    });

    // Execute migration
    const result = await instantDB.transact(transactions);
    console.log('✅ Products migration completed:', result);
    
    return products.length;
  } catch (error) {
    console.error('❌ Error migrating products:', error);
    throw error;
  }
}

// Migrate blog posts from Firebase to InstantDB
async function migrateBlogPosts() {
  console.log('📝 Migrating blog posts...');
  
  try {
    // Fetch blog posts from Firebase
    const blogSnapshot = await firestore.collection('blogPosts').orderBy('date', 'desc').get();
    const posts = blogSnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data(),
    }));

    console.log(`Found ${posts.length} blog posts to migrate`);

    // Transform and migrate each post
    const transactions = posts.map(post => {
      const transformedPost = {
        title: post.title,
        slug: post.slug,
        excerpt: post.excerpt,
        content: post.content,
        imageSrc: post.imageSrc,
        imageAlt: post.imageAlt,
        dataAiHint: post.dataAiHint || '',
        author: post.author,
        date: new Date(post.date).getTime(),
        isPublished: true,
        tags: post.tags || [],
        createdAt: Date.now(),
      };

      return instantDB.tx.blogPosts[post.id].update(transformedPost);
    });

    // Execute migration
    const result = await instantDB.transact(transactions);
    console.log('✅ Blog posts migration completed:', result);
    
    return posts.length;
  } catch (error) {
    console.error('❌ Error migrating blog posts:', error);
    throw error;
  }
}

// Migrate promo codes from Firebase to InstantDB
async function migratePromoCodes() {
  console.log('🎫 Migrating promo codes...');
  
  try {
    // Define promo codes (or fetch from Firebase if stored)
    const promoCodes = [
      {
        code: "BIO10",
        description: "10% off your order",
        discountType: "percentage",
        amount: 10,
        expiresAt: null,
        isActive: true,
        minOrderAmount: 0,
        maxUses: null,
        usedCount: 0,
        createdAt: Date.now(),
      },
      {
        code: "BIO50",
        description: "₹50 off your order",
        discountType: "fixed",
        amount: 50,
        expiresAt: null,
        isActive: true,
        minOrderAmount: 200,
        maxUses: null,
        usedCount: 0,
        createdAt: Date.now(),
      },
    ];

    console.log(`Migrating ${promoCodes.length} promo codes`);

    // Transform and migrate each promo code
    const transactions = promoCodes.map(promo => 
      instantDB.tx.promoCodes[promo.code].update(promo)
    );

    // Execute migration
    const result = await instantDB.transact(transactions);
    console.log('✅ Promo codes migration completed:', result);
    
    return promoCodes.length;
  } catch (error) {
    console.error('❌ Error migrating promo codes:', error);
    throw error;
  }
}

// Migrate testimonials from Firebase to InstantDB
async function migrateTestimonials() {
  console.log('💬 Migrating testimonials...');
  
  try {
    // Define sample testimonials (or fetch from Firebase if stored)
    const testimonials = [
      {
        quote: "BioWe products have transformed my garden! The organic fertilizers work amazingly well.",
        author: "Sarah Johnson",
        role: "Home Gardener",
        avatarSrc: "/images/avatars/sarah.jpg",
        dataAiHint: "professional headshot",
        isApproved: true,
        createdAt: Date.now(),
        order: 1,
      },
      {
        quote: "Our commercial farm has seen a 40% increase in yield since switching to BioWe products.",
        author: "Mike Chen",
        role: "Commercial Farmer",
        avatarSrc: "/images/avatars/mike.jpg",
        dataAiHint: "farm worker portrait",
        isApproved: true,
        createdAt: Date.now(),
        order: 2,
      },
    ];

    console.log(`Migrating ${testimonials.length} testimonials`);

    // Transform and migrate each testimonial
    const transactions = testimonials.map(testimonial => 
      instantDB.tx.testimonials[id()].update(testimonial)
    );

    // Execute migration
    const result = await instantDB.transact(transactions);
    console.log('✅ Testimonials migration completed:', result);
    
    return testimonials.length;
  } catch (error) {
    console.error('❌ Error migrating testimonials:', error);
    throw error;
  }
}

// Main migration function
async function runMigration() {
  console.log('🚀 Starting Firebase to InstantDB migration...');
  console.log('===============================================');

  try {
    const results = {
      products: 0,
      blogPosts: 0,
      promoCodes: 0,
      testimonials: 0,
    };

    // Run migrations in sequence
    results.products = await migrateProducts();
    results.blogPosts = await migrateBlogPosts();
    results.promoCodes = await migratePromoCodes();
    results.testimonials = await migrateTestimonials();

    console.log('===============================================');
    console.log('🎉 Migration completed successfully!');
    console.log('Results:');
    console.log(`  - Products: ${results.products}`);
    console.log(`  - Blog Posts: ${results.blogPosts}`);
    console.log(`  - Promo Codes: ${results.promoCodes}`);
    console.log(`  - Testimonials: ${results.testimonials}`);
    console.log('===============================================');

  } catch (error) {
    console.error('💥 Migration failed:', error);
    process.exit(1);
  }
}

// Execute migration if run directly
if (require.main === module) {
  runMigration();
}

export {
  migrateProducts,
  migrateBlogPosts,
  migratePromoCodes,
  migrateTestimonials,
  runMigration,
};