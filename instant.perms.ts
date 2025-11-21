// InstantDB Permissions for BioWe E-commerce Migration
// This file defines the security rules for accessing data

const rules = {
  // Default rule - deny all operations unless explicitly allowed
  $default: {
    allow: {
      read: "false",
      create: "false", 
      update: "false",
      delete: "false",
    },
  },

  // User profiles - users can read their own profile, admins can read/write all
  profiles: {
    bind: [
      'isOwner', 
      "auth.id == data.uid",
      'isAdmin',
      "data.isAdmin == true",
    ],
    allow: {
      read: 'isOwner || isAdmin',
      create: 'isOwner',
      update: 'isOwner || isAdmin',
      delete: 'isAdmin', // Only admins can delete profiles
    },
  },

  // Products - anyone can read, only admins can write
  products: {
    allow: {
      read: "true", // Public read access for product catalog
      create: "data.isAdmin == true",
      update: "data.isAdmin == true",
      delete: "data.isAdmin == true",
    },
  },

  // Blog posts - anyone can read published posts, only admins can write
  blogPosts: {
    allow: {
      read: "data.isPublished == true || data.isAdmin == true",
      create: "data.isAdmin == true",
      update: "data.isAdmin == true", 
      delete: "data.isAdmin == true",
    },
  },

  // Orders - users can read their own orders, admins can read/write all
  orders: {
    bind: [
      'isOwner',
      "auth.id == data.userId",
      'isAdmin',
      "data.isAdmin == true",
    ],
    allow: {
      read: 'isOwner || isAdmin',
      create: 'isOwner',
      update: 'isAdmin', // Only admins can update order status
      delete: 'isAdmin',
    },
  },

  // Order items - only accessible through orders (read-only for users)
  orderItems: {
    bind: [
      'isOrderOwner',
      "auth.id == data.order.userId",
      'isAdmin',
      "data.isAdmin == true",
    ],
    allow: {
      read: 'isOrderOwner || isAdmin',
      create: "false", // Created through orders
      update: 'isAdmin',
      delete: 'isAdmin',
    },
  },

  // Cart items - users can manage their own cart
  cartItems: {
    bind: [
      'isOwner',
      "auth.id == data.userId",
    ],
    allow: {
      read: 'isOwner',
      create: 'isOwner',
      update: 'isOwner', 
      delete: 'isOwner',
    },
  },

  // Categories - public read, admin write
  categories: {
    allow: {
      read: "true",
      create: "data.isAdmin == true",
      update: "data.isAdmin == true",
      delete: "data.isAdmin == true",
    },
  },

  // Promo codes - public read for active codes, admin write
  promoCodes: {
    allow: {
      read: "data.isActive == true || data.isAdmin == true",
      create: "data.isAdmin == true",
      update: "data.isAdmin == true",
      delete: "data.isAdmin == true",
    },
  },

  // Testimonials - public read for approved ones, admin write
  testimonials: {
    allow: {
      read: "data.isApproved == true || data.isAdmin == true",
      create: "data.isAdmin == true", // Could allow customer submissions
      update: "data.isAdmin == true",
      delete: "data.isAdmin == true",
    },
  },

  // Attributes - protect against schema changes in production
  attrs: {
    allow: {
      $default: "false", // No dynamic attribute creation
    },
  },
};

export default rules;