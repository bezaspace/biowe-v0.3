/**
 * Order Seeding Script for BioWe E-commerce
 * Seeds the database with realistic mock orders for admin testing
 */

import { init, id } from '@instantdb/admin';
import schema from '../instant.schema';

// Initialize InstantDB Admin
const INSTANT_APP_ID = process.env.NEXT_PUBLIC_INSTANT_APP_ID;
const INSTANT_ADMIN_TOKEN = process.env.INSTANT_APP_ADMIN_TOKEN;

if (!INSTANT_APP_ID || !INSTANT_ADMIN_TOKEN) {
  console.error('❌ Missing InstantDB environment variables');
  process.exit(1);
}

const db = init({
  appId: INSTANT_APP_ID,
  adminToken: INSTANT_ADMIN_TOKEN,
});

const now = Date.now();

/**
 * Mock Users
 */
const mockUsers = [
  {
    id: 'user-1',
    displayName: 'Maria Rodriguez',
    email: 'maria.rodriguez@email.com'
  },
  {
    id: 'user-2',
    displayName: 'John Smith',
    email: 'john.smith@email.com'
  },
  {
    id: 'user-3',
    displayName: 'Sarah Johnson',
    email: 'sarah.johnson@email.com'
  },
  {
    id: 'user-4',
    displayName: 'David Chen',
    email: 'david.chen@email.com'
  },
  {
    id: 'user-5',
    displayName: 'Emily Davis',
    email: 'emily.davis@email.com'
  },
  {
    id: 'user-6',
    displayName: 'Michael Brown',
    email: 'michael.brown@email.com'
  }
];

/**
 * Mock Products (matching the schema from seed-comprehensive.ts)
 */
const mockProducts = [
  { id: 'product-1', name: 'De-Compose', price: 25.99, imageSrc: '/images/products/de compose.png' },
  { id: 'product-2', name: 'Bio fertilizer', price: 18.50, imageSrc: '/images/products/bio fertilizer.png' },
  { id: 'product-3', name: 'Bio Fungicide', price: 22.00, imageSrc: '/images/products/bio fungicide.png' },
  { id: 'product-4', name: 'Bio Pesticide', price: 20.75, imageSrc: '/images/products/bio pesticide.png' },
  { id: 'product-5', name: 'MYCO POWER', price: 29.99, imageSrc: '/images/products/myco powder.png' },
  { id: 'product-6', name: 'Sea Wonder- Seaweed Extract', price: 15.50, imageSrc: '/images/products/sea wonder.png' },
  { id: 'product-7', name: 'Enriched Cocopeat', price: 8.99, imageSrc: '/images/products/cocpeat.png' },
  { id: 'product-8', name: 'Vermiculite', price: 10.50, imageSrc: '/images/products/vermiculite.png' },
  { id: 'product-9', name: 'Perlite', price: 9.75, imageSrc: '/images/products/perlite.png' },
  { id: 'product-10', name: 'Vermicompost', price: 12.50, imageSrc: '/images/products/vermicompost.png' }
];

/**
 * Mock Shipping Addresses
 */
const mockAddresses = [
  {
    fullName: 'Maria Rodriguez',
    addressLine1: '123 Garden Street',
    addressLine2: 'Apt 4B',
    city: 'San Francisco',
    state: 'CA',
    postalCode: '94102',
    country: 'USA',
    phoneNumber: '+1-555-0101'
  },
  {
    fullName: 'John Smith',
    addressLine1: '456 Oak Avenue',
    city: 'Los Angeles',
    state: 'CA',
    postalCode: '90210',
    country: 'USA',
    phoneNumber: '+1-555-0202'
  },
  {
    fullName: 'Sarah Johnson',
    addressLine1: '789 Pine Road',
    addressLine2: 'Suite 200',
    city: 'Seattle',
    state: 'WA',
    postalCode: '98101',
    country: 'USA',
    phoneNumber: '+1-555-0303'
  },
  {
    fullName: 'David Chen',
    addressLine1: '321 Maple Lane',
    city: 'Portland',
    state: 'OR',
    postalCode: '97201',
    country: 'USA',
    phoneNumber: '+1-555-0404'
  },
  {
    fullName: 'Emily Davis',
    addressLine1: '654 Cedar Street',
    city: 'Denver',
    state: 'CO',
    postalCode: '80202',
    country: 'USA',
    phoneNumber: '+1-555-0505'
  },
  {
    fullName: 'Michael Brown',
    addressLine1: '987 Elm Drive',
    city: 'Austin',
    state: 'TX',
    postalCode: '78701',
    country: 'USA',
    phoneNumber: '+1-555-0606'
  }
];

/**
 * Generate order number
 */
function generateOrderNumber(index: number): string {
  const year = new Date().getFullYear();
  const paddedIndex = index.toString().padStart(3, '0');
  return `ORD-${year}-${paddedIndex}`;
}

/**
 * Calculate shipping cost
 */
function calculateShippingCost(subtotal: number): number {
  if (subtotal >= 500) return 0; // Free shipping over $500
  return 50; // Flat rate shipping
}

/**
 * Calculate tax (18% GST)
 */
function calculateTax(subtotal: number): number {
  return subtotal * 0.18;
}

/**
 * Create mock orders with realistic scenarios
 */
const mockOrders = [
  // Order 1: Recent pending order
  {
    orderNumber: generateOrderNumber(1),
    userId: 'user-1',
    userEmail: 'maria.rodriguez@email.com',
    userName: 'Maria Rodriguez',
    items: [
      {
        productId: 'product-1',
        productName: 'De-Compose',
        productPrice: 25.99,
        productImageSrc: '/images/products/de compose.png',
        quantity: 2,
        subtotal: 51.98
      },
      {
        productId: 'product-6',
        productName: 'Sea Wonder- Seaweed Extract',
        productPrice: 15.50,
        productImageSrc: '/images/products/sea wonder.png',
        quantity: 1,
        subtotal: 15.50
      }
    ],
    shippingAddress: mockAddresses[0],
    status: 'pending' as const,
    paymentStatus: 'pending' as const,
    createdAt: new Date(now - 2 * 60 * 60 * 1000).toISOString(), // 2 hours ago
    updatedAt: new Date(now - 2 * 60 * 60 * 1000).toISOString(),
    notes: 'Please deliver during business hours'
  },

  // Order 2: Confirmed order
  {
    orderNumber: generateOrderNumber(2),
    userId: 'user-2',
    userEmail: 'john.smith@email.com',
    userName: 'John Smith',
    items: [
      {
        productId: 'product-2',
        productName: 'Bio fertilizer',
        productPrice: 18.50,
        productImageSrc: '/images/products/bio fertilizer.png',
        quantity: 3,
        subtotal: 55.50
      },
      {
        productId: 'product-3',
        productName: 'Bio Fungicide',
        productPrice: 22.00,
        productImageSrc: '/images/products/bio fungicide.png',
        quantity: 1,
        subtotal: 22.00
      }
    ],
    shippingAddress: mockAddresses[1],
    status: 'confirmed' as const,
    paymentStatus: 'paid' as const,
    createdAt: new Date(now - 6 * 60 * 60 * 1000).toISOString(), // 6 hours ago
    updatedAt: new Date(now - 4 * 60 * 60 * 1000).toISOString(),
    confirmedAt: new Date(now - 4 * 60 * 60 * 1000).toISOString(),
    notes: 'First time customer, please include product information sheet'
  },

  // Order 3: Processing order
  {
    orderNumber: generateOrderNumber(3),
    userId: 'user-3',
    userEmail: 'sarah.johnson@email.com',
    userName: 'Sarah Johnson',
    items: [
      {
        productId: 'product-5',
        productName: 'MYCO POWER',
        productPrice: 29.99,
        productImageSrc: '/images/products/myco powder.png',
        quantity: 2,
        subtotal: 59.98
      },
      {
        productId: 'product-8',
        productName: 'Vermiculite',
        productPrice: 10.50,
        productImageSrc: '/images/products/vermiculite.png',
        quantity: 4,
        subtotal: 42.00
      }
    ],
    shippingAddress: mockAddresses[2],
    status: 'processing' as const,
    paymentStatus: 'paid' as const,
    createdAt: new Date(now - 12 * 60 * 60 * 1000).toISOString(), // 12 hours ago
    updatedAt: new Date(now - 8 * 60 * 60 * 1000).toISOString(),
    confirmedAt: new Date(now - 10 * 60 * 60 * 1000).toISOString(),
    adminNotes: 'Rush order - customer needs for weekend planting'
  },

  // Order 4: Shipped order
  {
    orderNumber: generateOrderNumber(4),
    userId: 'user-4',
    userEmail: 'david.chen@email.com',
    userName: 'David Chen',
    items: [
      {
        productId: 'product-4',
        productName: 'Bio Pesticide',
        productPrice: 20.75,
        productImageSrc: '/images/products/bio pesticide.png',
        quantity: 1,
        subtotal: 20.75
      },
      {
        productId: 'product-9',
        productName: 'Perlite',
        productPrice: 9.75,
        productImageSrc: '/images/products/perlite.png',
        quantity: 6,
        subtotal: 58.50
      }
    ],
    shippingAddress: mockAddresses[3],
    status: 'shipped' as const,
    paymentStatus: 'paid' as const,
    createdAt: new Date(now - 24 * 60 * 60 * 1000).toISOString(), // 1 day ago
    updatedAt: new Date(now - 6 * 60 * 60 * 1000).toISOString(),
    confirmedAt: new Date(now - 20 * 60 * 60 * 1000).toISOString(),
    shippedAt: new Date(now - 6 * 60 * 60 * 1000).toISOString(),
    trackingNumber: 'TRK123456789',
    estimatedDelivery: new Date(now + 24 * 60 * 60 * 1000).toISOString(), // Tomorrow
    adminNotes: 'Shipped via Express delivery'
  },

  // Order 5: Delivered order
  {
    orderNumber: generateOrderNumber(5),
    userId: 'user-5',
    userEmail: 'emily.davis@email.com',
    userName: 'Emily Davis',
    items: [
      {
        productId: 'product-10',
        productName: 'Vermicompost',
        productPrice: 12.50,
        productImageSrc: '/images/products/vermicompost.png',
        quantity: 5,
        subtotal: 62.50
      },
      {
        productId: 'product-7',
        productName: 'Enriched Cocopeat',
        productPrice: 8.99,
        productImageSrc: '/images/products/cocpeat.png',
        quantity: 3,
        subtotal: 26.97
      }
    ],
    shippingAddress: mockAddresses[4],
    status: 'delivered' as const,
    paymentStatus: 'paid' as const,
    createdAt: new Date(now - 3 * 24 * 60 * 60 * 1000).toISOString(), // 3 days ago
    updatedAt: new Date(now - 24 * 60 * 60 * 1000).toISOString(),
    confirmedAt: new Date(now - 2.5 * 24 * 60 * 60 * 1000).toISOString(),
    shippedAt: new Date(now - 2 * 24 * 60 * 60 * 1000).toISOString(),
    deliveredAt: new Date(now - 24 * 60 * 60 * 1000).toISOString(),
    trackingNumber: 'TRK987654321',
    adminNotes: 'Customer very satisfied with products'
  },

  // Order 6: Large order with discount
  {
    orderNumber: generateOrderNumber(6),
    userId: 'user-6',
    userEmail: 'michael.brown@email.com',
    userName: 'Michael Brown',
    items: [
      {
        productId: 'product-1',
        productName: 'De-Compose',
        productPrice: 25.99,
        productImageSrc: '/images/products/de compose.png',
        quantity: 10,
        subtotal: 259.90
      },
      {
        productId: 'product-2',
        productName: 'Bio fertilizer',
        productPrice: 18.50,
        productImageSrc: '/images/products/bio fertilizer.png',
        quantity: 8,
        subtotal: 148.00
      },
      {
        productId: 'product-3',
        productName: 'Bio Fungicide',
        productPrice: 22.00,
        productImageSrc: '/images/products/bio fungicide.png',
        quantity: 5,
        subtotal: 110.00
      }
    ],
    shippingAddress: mockAddresses[5],
    status: 'confirmed' as const,
    paymentStatus: 'paid' as const,
    createdAt: new Date(now - 4 * 60 * 60 * 1000).toISOString(), // 4 hours ago
    updatedAt: new Date(now - 3 * 60 * 60 * 1000).toISOString(),
    confirmedAt: new Date(now - 3 * 60 * 60 * 1000).toISOString(),
    notes: 'Commercial order - please include wholesale pricing info'
  },

  // Order 7: Cancelled order
  {
    orderNumber: generateOrderNumber(7),
    userId: 'user-1',
    userEmail: 'maria.rodriguez@email.com',
    userName: 'Maria Rodriguez',
    items: [
      {
        productId: 'product-6',
        productName: 'Sea Wonder- Seaweed Extract',
        productPrice: 15.50,
        productImageSrc: '/images/products/sea wonder.png',
        quantity: 1,
        subtotal: 15.50
      }
    ],
    shippingAddress: mockAddresses[0],
    status: 'cancelled' as const,
    paymentStatus: 'refunded' as const,
    createdAt: new Date(now - 24 * 60 * 60 * 1000).toISOString(), // 1 day ago
    updatedAt: new Date(now - 12 * 60 * 60 * 1000).toISOString(),
    adminNotes: 'Customer cancelled due to duplicate order'
  },

  // Order 8: Order requiring attention
  {
    orderNumber: generateOrderNumber(8),
    userId: 'user-3',
    userEmail: 'sarah.johnson@email.com',
    userName: 'Sarah Johnson',
    items: [
      {
        productId: 'product-4',
        productName: 'Bio Pesticide',
        productPrice: 20.75,
        productImageSrc: '/images/products/bio pesticide.png',
        quantity: 1,
        subtotal: 20.75
      }
    ],
    shippingAddress: mockAddresses[2],
    status: 'processing' as const,
    paymentStatus: 'pending' as const,
    createdAt: new Date(now - 8 * 60 * 60 * 1000).toISOString(), // 8 hours ago
    updatedAt: new Date(now - 8 * 60 * 60 * 1000).toISOString(),
    adminNotes: 'Payment issue - needs follow up with customer'
  }
];

/**
 * Calculate order summaries for all orders
 */
const ordersWithSummaries = mockOrders.map((order, index) => {
  const subtotal = order.items.reduce((sum, item) => sum + item.subtotal, 0);
  const shippingCost = calculateShippingCost(subtotal);
  const taxAmount = calculateTax(subtotal);
  const totalAmount = subtotal + shippingCost + taxAmount;

  return {
    ...order,
    id: id(),
    summary: {
      subtotal,
      discountAmount: 0, // None for now, but can be added
      discountCode: undefined,
      shippingCost,
      taxAmount,
      totalAmount
    }
  };
});

/**
 * Main seeding function
 */
async function seedOrders() {
  console.log('📦 Starting Order seeding...');
  console.log('=====================================');

  try {
    // Seed Orders
    console.log('🛒 Seeding orders...');
    const orderTransactions = ordersWithSummaries.map(order => {
      return db.tx.orders[order.id].update({
        id: order.id,
        orderNumber: order.orderNumber,
        userId: order.userId,
        userEmail: order.userEmail,
        userName: order.userName,
        shippingAddress: order.shippingAddress,
        status: order.status,
        paymentStatus: order.paymentStatus,
        createdAt: order.createdAt,
        updatedAt: order.updatedAt,
        confirmedAt: order.confirmedAt,
        shippedAt: order.shippedAt,
        deliveredAt: order.deliveredAt,
        notes: order.notes,
        adminNotes: order.adminNotes,
        trackingNumber: order.trackingNumber,
        estimatedDelivery: order.estimatedDelivery,
        // Store summary and items as JSON
        summary: order.summary,
        items: order.items
      });
    });

    const orderResult = await db.transact(orderTransactions);
    console.log(`✅ Seeded ${ordersWithSummaries.length} orders`);

    console.log('=====================================');
    console.log('🎉 Order seeding completed successfully!');
    console.log('\n📊 Summary:');
    console.log(`  📦 Total Orders: ${ordersWithSummaries.length}`);
    
    // Status breakdown
    const statusBreakdown = ordersWithSummaries.reduce((acc, order) => {
      acc[order.status] = (acc[order.status] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);

    console.log('  📈 Status Breakdown:');
    Object.entries(statusBreakdown).forEach(([status, count]) => {
      console.log(`    ${status}: ${count} orders`);
    });

    console.log(`  💰 Total Order Value: $${ordersWithSummaries.reduce((sum, order) => sum + order.summary.totalAmount, 0).toFixed(2)}`);
    console.log('=====================================\n');

  } catch (error) {
    console.error('❌ Order seeding failed:', error);
    process.exit(1);
  }
}

// Run seeding if called directly
if (require.main === module) {
  seedOrders();
}

export {
  seedOrders,
  mockOrders,
  ordersWithSummaries
};