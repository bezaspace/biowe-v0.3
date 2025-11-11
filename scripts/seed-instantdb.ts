/**
 * InstantDB Seed Data Script
 * Seeds the database with sample products, blog posts, and other data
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
  schema,
});

const now = Date.now();

/**
 * Sample Product Data
 */
const sampleProducts = [
  {
    name: "Organic Bio Fertilizer",
    description: "Premium organic fertilizer that enriches soil and promotes healthy plant growth. Made from natural compost and organic matter.",
    price: 299.99,
    imageSrc: "/images/products/bio fertilizer.png",
    imageAlt: "Organic Bio Fertilizer bag",
    category: "fertilizers",
    dataAiHint: "organic fertilizer bag agriculture",
    rating: 4.8,
    reviewCount: 156,
    availability: "In Stock",
    features: [
      "100% Organic",
      "Slow-release formula",
      "Improves soil health",
      "Safe for all plants"
    ],
    howToUse: [
      "Apply 1-2 inches around plant base",
      "Water thoroughly after application",
      "Reapply every 2-3 months"
    ],
    ingredients: "Composted organic matter, beneficial microbes, natural minerals",
    safetyInfo: "Non-toxic and safe for pets and children",
    createdAt: now,
    isActive: true,
  },
  {
    name: "Bio Fungicide",
    description: "Natural fungicide that protects plants from common fungal diseases while being safe for beneficial organisms.",
    price: 199.99,
    imageSrc: "/images/products/bio fungicide.png",
    imageAlt: "Bio Fungicide spray bottle",
    category: "pesticides",
    dataAiHint: "plant spray bottle agriculture",
    rating: 4.6,
    reviewCount: 89,
    availability: "In Stock",
    features: [
      "Natural formula",
      "Non-toxic to beneficial insects",
      "Prevents fungal diseases",
      "Easy to apply"
    ],
    howToUse: [
      "Mix with water as per instructions",
      "Spray on affected plants",
      "Apply during early morning or evening"
    ],
    ingredients: "Neem oil, copper sulfate, natural surfactants",
    safetyInfo: "Avoid spraying during hot sun. Keep away from children.",
    createdAt: now,
    isActive: true,
  },
  {
    name: "Bio Pesticide",
    description: "Effective organic pesticide that controls harmful insects while preserving beneficial garden life.",
    price: 249.99,
    imageSrc: "/images/products/bio pesticide.png",
    imageAlt: "Bio Pesticide container",
    category: "pesticides",
    dataAiHint: "pesticide container organic farming",
    rating: 4.7,
    reviewCount: 124,
    availability: "In Stock",
    features: [
      "Organic certified",
      "Targets harmful pests only",
      "Environmentally safe",
      "Long-lasting protection"
    ],
    howToUse: [
      "Dilute according to package instructions",
      "Spray evenly on plant surfaces",
      "Reapply after rain"
    ],
    ingredients: "Bacillus thuringiensis, pyrethrin, botanical extracts",
    safetyInfo: "Do not spray near water sources. Wash hands after use.",
    createdAt: now,
    isActive: true,
  },
  {
    name: "Vermicompost",
    description: "Premium quality vermicompost produced by earthworms, providing essential nutrients for plant growth.",
    price: 399.99,
    imageSrc: "/images/products/vermicompost.png",
    imageAlt: "Vermicompost in container",
    category: "compost",
    dataAiHint: "compost earthworms organic",
    rating: 4.9,
    reviewCount: 203,
    availability: "In Stock",
    features: [
      "Rich in beneficial microbes",
      "Improves soil structure",
      "Contains plant growth hormones",
      "Enhances plant immunity"
    ],
    howToUse: [
      "Mix with potting soil (20-30%)",
      "Apply as top dressing",
      "Use for potting mix preparation"
    ],
    ingredients: "Worm castings, decomposed organic matter",
    safetyInfo: "Natural and safe for all plants and soil types",
    createdAt: now,
    isActive: true,
  },
  {
    name: "Sea Wonder",
    description: "Seaweed-based organic fertilizer that provides essential micronutrients and improves plant stress resistance.",
    price: 349.99,
    imageSrc: "/images/products/sea wonder.png",
    imageAlt: "Sea Wonder fertilizer",
    category: "fertilizers",
    dataAiHint: "seaweed fertilizer organic",
    rating: 4.5,
    reviewCount: 87,
    availability: "In Stock",
    features: [
      "Rich in trace elements",
      "Improves plant stress tolerance",
      "Enhances root development",
      "Organic certified"
    ],
    howToUse: [
      "Dissolve in water (1 tbsp per gallon)",
      "Water plants with solution",
      "Apply weekly during growing season"
    ],
    ingredients: "Dried seaweed, kelp extract, marine minerals",
    safetyInfo: "Safe for all plants and soil organisms",
    createdAt: now,
    isActive: true,
  },
];

/**
 * Sample Blog Post Data
 */
const sampleBlogPosts = [
  {
    title: "The Complete Guide to Organic Gardening",
    slug: "complete-guide-organic-gardening",
    excerpt: "Learn the fundamentals of organic gardening and how to grow healthy, chemical-free plants in your own backyard.",
    content: `
# The Complete Guide to Organic Gardening

Organic gardening is more than just avoiding synthetic chemicals – it's about creating a healthy ecosystem that supports plant growth naturally.

## Getting Started with Organic Gardening

### Soil Preparation
The foundation of organic gardening is healthy soil. Start by:
- Testing your soil pH and nutrient levels
- Adding organic matter like compost
- Encouraging beneficial soil organisms

### Plant Selection
Choose plants that are:
- Well-suited to your climate
- Disease-resistant varieties
- Native or adapted to your region

### Natural Pest Management
Instead of chemical pesticides, use:
- Beneficial insects
- Companion planting
- Natural predators
- Organic sprays

## Benefits of Organic Gardening

1. **Healthier Food**: No synthetic chemical residues
2. **Better Soil**: Improved structure and fertility
3. **Environmental Protection**: No groundwater contamination
4. **Biodiversity**: Supports beneficial wildlife

## Common Organic Techniques

- **Crop Rotation**: Prevents soil depletion
- **Composting**: Recycles organic waste
- **Mulching**: Conserves moisture and suppresses weeds
- **Integrated Pest Management**: Holistic pest control

Start your organic gardening journey today and enjoy the benefits of growing your own healthy, sustainable food!
    `,
    imageSrc: "/images/blog/organic-gardening.jpg",
    imageAlt: "Organic garden with vegetables",
    dataAiHint: "organic garden vegetables",
    author: "Dr. Sarah Green",
    date: now - 7 * 24 * 60 * 60 * 1000, // 7 days ago
    isPublished: true,
    tags: ["organic", "gardening", "sustainable", "tips"],
    createdAt: now,
  },
  {
    title: "Bio Fertilizers: Nature's Way to Enrich Soil",
    slug: "bio-fertilizers-nature-soil",
    excerpt: "Discover how bio fertilizers can transform your soil health and boost plant growth using natural microorganisms.",
    content: `
# Bio Fertilizers: Nature's Way to Enrich Soil

Bio fertilizers are living microorganisms that enhance plant growth by making nutrients more available in the soil.

## What Are Bio Fertilizers?

Bio fertilizers contain beneficial bacteria, fungi, and other microorganisms that:
- Fix atmospheric nitrogen
- Solubilize phosphorus
- Decompose organic matter
- Produce plant growth hormones

## Types of Bio Fertilizers

### Nitrogen-Fixing Bacteria
- **Rhizobium**: Forms nodules on legume roots
- **Azotobacter**: Free-living nitrogen fixer
- **Azospirillum**: Associates with cereal crops

### Phosphate-Solubilizing Microorganisms
- **Bacillus** species
- **Pseudomonas** species
- **Mycorrhizal fungi**

### Organic Matter Decomposers
- **Trichoderma**: Controls soil pathogens
- **Cellulolytic bacteria**: Break down cellulose
- **Compost microorganisms**: Complete the composting process

## Benefits of Bio Fertilizers

1. **Environmental Safety**: No pollution or toxicity
2. **Cost-Effective**: Reduce fertilizer costs
3. **Soil Health**: Improve soil structure and biology
4. **Sustainability**: Renewable and eco-friendly

## Application Methods

- **Seed Treatment**: Coat seeds before planting
- **Soil Application**: Mix with compost or soil
- **Foliar Spray**: Apply as diluted solution
- **Drip Irrigation**: Inject into irrigation system

## Best Practices

- Use within expiry date
- Store in cool, dry conditions
- Avoid mixing with chemical pesticides
- Apply during optimal soil conditions

Incorporate bio fertilizers into your gardening routine for healthier plants and sustainable growth!
    `,
    imageSrc: "/images/blog/bio-fertilizers.jpg",
    imageAlt: "Bio fertilizer application",
    dataAiHint: "fertilizer application soil",
    author: "Prof. Michael Root",
    date: now - 14 * 24 * 60 * 60 * 1000, // 14 days ago
    isPublished: true,
    tags: ["fertilizers", "microorganisms", "soil health", "sustainable"],
    createdAt: now,
  },
];

/**
 * Sample Promo Codes
 */
const samplePromoCodes = [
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
    createdAt: now,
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
    createdAt: now,
  },
  {
    code: "ORGANIC20",
    description: "20% off organic products",
    discountType: "percentage",
    amount: 20,
    expiresAt: now + 30 * 24 * 60 * 60 * 1000, // 30 days from now
    isActive: true,
    minOrderAmount: 300,
    maxUses: 100,
    usedCount: 0,
    createdAt: now,
  },
];

/**
 * Sample Testimonials
 */
const sampleTestimonials = [
  {
    quote: "BioWe products have completely transformed my garden! The organic fertilizers work amazingly well, and I've seen a 50% increase in my vegetable yield.",
    author: "Sarah Johnson",
    role: "Home Gardener",
    avatarSrc: "/images/avatars/sarah.jpg",
    dataAiHint: "professional headshot gardener",
    isApproved: true,
    createdAt: now,
    order: 1,
  },
  {
    quote: "Our commercial farm has seen a 40% increase in yield since switching to BioWe products. The bio pesticides are highly effective and environmentally safe.",
    author: "Mike Chen",
    role: "Commercial Farmer",
    avatarSrc: "/images/avatars/mike.jpg",
    dataAiHint: "farm worker portrait",
    isApproved: true,
    createdAt: now,
    order: 2,
  },
  {
    quote: "The customer service is outstanding! They helped me choose the right products for my specific soil conditions. Highly recommended!",
    author: "Emma Williams",
    role: "Urban Gardener",
    avatarSrc: "/images/avatars/emma.jpg",
    dataAiHint: "female gardener portrait",
    isApproved: true,
    createdAt: now,
    order: 3,
  },
];

/**
 * Main seeding function
 */
async function seedDatabase() {
  console.log('🌱 Starting InstantDB seed...');
  console.log('====================================');

  try {
    // Seed Products
    console.log('📦 Seeding products...');
    const productTransactions = sampleProducts.map(product =>
      db.tx.products[id()].update(product)
    );
    const productResult = await db.transact(productTransactions);
    console.log(`✅ Seeded ${sampleProducts.length} products`);

    // Seed Blog Posts
    console.log('📝 Seeding blog posts...');
    const blogTransactions = sampleBlogPosts.map(post =>
      db.tx.blogPosts[id()].update(post)
    );
    const blogResult = await db.transact(blogTransactions);
    console.log(`✅ Seeded ${sampleBlogPosts.length} blog posts`);

    // Seed Promo Codes
    console.log('🎫 Seeding promo codes...');
    const promoTransactions = samplePromoCodes.map(promo =>
      db.tx.promoCodes[promo.code].update(promo)
    );
    const promoResult = await db.transact(promoTransactions);
    console.log(`✅ Seeded ${samplePromoCodes.length} promo codes`);

    // Seed Testimonials
    console.log('💬 Seeding testimonials...');
    const testimonialTransactions = sampleTestimonials.map(testimonial =>
      db.tx.testimonials[id()].update(testimonial)
    );
    const testimonialResult = await db.transact(testimonialTransactions);
    console.log(`✅ Seeded ${sampleTestimonials.length} testimonials`);

    console.log('====================================');
    console.log('🎉 Database seeded successfully!');
    console.log('\nSummary:');
    console.log(`  📦 Products: ${sampleProducts.length}`);
    console.log(`  📝 Blog Posts: ${sampleBlogPosts.length}`);
    console.log(`  🎫 Promo Codes: ${samplePromoCodes.length}`);
    console.log(`  💬 Testimonials: ${sampleTestimonials.length}`);
    console.log('====================================\n');

  } catch (error) {
    console.error('❌ Seeding failed:', error);
    process.exit(1);
  }
}

// Run seeding if called directly
if (require.main === module) {
  seedDatabase();
}

export {
  seedDatabase,
  sampleProducts,
  sampleBlogPosts,
  samplePromoCodes,
  sampleTestimonials,
};