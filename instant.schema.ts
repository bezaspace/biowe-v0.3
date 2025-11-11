import { i } from '@instantdb/react';

// InstantDB Schema for BioWe E-commerce Migration
// Using the correct i.graph API for v0.12.37

const _schema = i.graph(
  'temp-app-id', // App ID is passed during init(), not here
  {
    // Special InstantDB user namespace
    $users: i.entity({
      email: i.string(),
      displayName: i.string(),
      photoURL: i.string(),
      createdAt: i.number(),
      lastLoginAt: i.number(),
    }),

    // User profiles
    profiles: i.entity({
      uid: i.string().unique().indexed(),
      email: i.string().unique().indexed(),
      displayName: i.string(),
      photoURL: i.string(),
      phoneNumber: i.string(),
      password: i.string(), // Hashed password
      shippingAddress: i.any(),
      isAdmin: i.boolean(),
      isEmailVerified: i.boolean(),
      emailVerificationToken: i.string(),
      passwordResetToken: i.string(),
      passwordResetExpires: i.number(),
      createdAt: i.number(),
      lastLoginAt: i.number(),
    }),

    // Product categories
    categories: i.entity({
      name: i.string(),
      slug: i.string(),
      description: i.string(),
      imageSrc: i.string(),
      createdAt: i.number(),
    }),

    // E-commerce products
    products: i.entity({
      name: i.string(),
      description: i.string(),
      price: i.number(),
      imageSrc: i.string(),
      imageAlt: i.string(),
      dataAiHint: i.string(),
      rating: i.number(),
      reviewCount: i.number(),
      availability: i.string(),
      features: i.any(),
      howToUse: i.any(),
      ingredients: i.any(),
      safetyInfo: i.string(),
      createdAt: i.number(),
      updatedAt: i.number(),
      isActive: i.boolean(),
    }),

    // Blog posts
    blogPosts: i.entity({
      title: i.string(),
      slug: i.string(),
      excerpt: i.string(),
      content: i.string(),
      imageSrc: i.string(),
      imageAlt: i.string(),
      dataAiHint: i.string(),
      author: i.string(),
      date: i.number(),
      isPublished: i.boolean(),
      tags: i.any(),
      createdAt: i.number(),
      updatedAt: i.number(),
    }),

    // Promo codes and discounts
    promoCodes: i.entity({
      code: i.string(),
      description: i.string(),
      discountType: i.string(),
      amount: i.number(),
      expiresAt: i.number(),
      isActive: i.boolean(),
      minOrderAmount: i.number(),
      maxUses: i.number(),
      usedCount: i.number(),
      createdAt: i.number(),
    }),

    // Customer testimonials
    testimonials: i.entity({
      quote: i.string(),
      author: i.string(),
      role: i.string(),
      avatarSrc: i.string(),
      dataAiHint: i.string(),
      isApproved: i.boolean(),
      createdAt: i.number(),
      order: i.number(),
    }),

    // Shopping cart items
    cartItems: i.entity({
      userId: i.string(),
      productId: i.string(),
      quantity: i.number(),
      addedAt: i.number(),
    }),

    // Individual order items
    orderItems: i.entity({
      productId: i.string(),
      productName: i.string(),
      productPrice: i.number(),
      productImageSrc: i.string(),
      quantity: i.number(),
      subtotal: i.number(),
    }),

    // Orders
    orders: i.entity({
      orderNumber: i.string(),
      userId: i.string(),
      userEmail: i.string(),
      userName: i.string(),
      items: i.any(), // OrderItem[]
      summary: i.any(), // OrderSummary
      shippingAddress: i.any(),
      status: i.string(),
      paymentStatus: i.string(),
      createdAt: i.string(),
      updatedAt: i.string(),
      confirmedAt: i.string(),
      shippedAt: i.string(),
      deliveredAt: i.string(),
      notes: i.string(),
      adminNotes: i.string(),
      trackingNumber: i.string(),
      estimatedDelivery: i.string(),
    }),
  },
  {
    // Links would go here, but let's start with a simple version first
    // User to Profile relationship
    userProfile: {
      forward: { on: 'profiles', has: 'one', label: '$user' },
      reverse: { on: '$users', has: 'one', label: 'profile' },
    },
  }
);

// This helps TypeScript display better intellisense
type _AppSchema = typeof _schema;
interface AppSchema extends _AppSchema {}
const schema: AppSchema = _schema;

export type { AppSchema };
export default schema;