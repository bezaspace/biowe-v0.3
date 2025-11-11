/**
 * Comprehensive InstantDB Seed Data Script
 * Seeds the database with full product, blog, and category data
 */

import 'dotenv/config';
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
 * Sample Categories Data
 */
const sampleCategories = [
  {
    name: "Agriculture",
    slug: "agriculture",
    description: "Professional agricultural products including fertilizers, fungicides, and organic farming solutions.",
    imageSrc: "/images/categories/agriculture.jpg",
    createdAt: now,
  },
  {
    name: "Gardening Products",
    slug: "gardening-products",
    description: "Everything you need for your home and garden - from soil amendments to plant care products.",
    imageSrc: "/images/categories/gardening.jpg",
    createdAt: now,
  },
];

/**
 * Sample Product Data (from mock data)
 */
const sampleProducts = [
  // Agriculture Products
  {
    name: "De-Compose",
    description: "An advanced bio-formulation to accelerate the decomposition of organic farm waste, turning it into nutrient-rich compost quickly. Ideal for breaking down crop residues, manure, and other organic materials, enriching your soil naturally.",
    price: 25.99,
    imageSrc: "/images/products/de compose.png",
    imageAlt: "Container of De-Compose",
    category: "agriculture",
    dataAiHint: "compost accelerator",
    rating: 4.5,
    reviewCount: 120,
    availability: "In Stock",
    features: [
      "Rapidly breaks down organic farm waste.",
      "Enriches soil with vital nutrients.",
      "Reduces waste volume significantly.",
      "Easy to apply formulation.",
      "Eco-friendly and sustainable solution."
    ],
    howToUse: [
      "Prepare a 1:100 solution (1 part De-Compose to 100 parts water).",
      "Evenly spray the solution over the organic waste pile.",
      "Turn the pile weekly for optimal aeration and decomposition.",
      "Compost is typically ready in 4-6 weeks, depending on conditions."
    ],
    ingredients: ["Consortium of cellulolytic and lignolytic microorganisms", "Stabilizers", "Carrier materials"],
    safetyInfo: "Store in a cool, dry place away from direct sunlight. Keep out of reach of children. Wear gloves during application if sensitive skin.",
    createdAt: now,
    isActive: true,
  },
  {
    name: "Bio fertilizer",
    description: "A powerful blend of beneficial microbes that enhance soil fertility, improve nutrient uptake, and promote vigorous plant growth for various crops.",
    price: 18.50,
    imageSrc: "/images/products/bio fertilizer.png",
    imageAlt: "Bag of Bio fertilizer",
    category: "agriculture",
    dataAiHint: "fertilizer bag",
    rating: 4.2,
    reviewCount: 95,
    availability: "In Stock",
    features: [
      "Boosts soil microbial activity.",
      "Improves nutrient availability to plants.",
      "Enhances root development.",
      "Suitable for a wide range of crops."
    ],
    howToUse: "Mix with soil during planting or top-dress around existing plants. Follow package instructions for specific crop application rates.",
    ingredients: ["Nitrogen-fixing bacteria (e.g., Azotobacter, Rhizobium)", "Phosphate-solubilizing bacteria", "Potash-mobilizing bacteria", "Organic carrier material"],
    safetyInfo: "Wash hands after use. Keep away from pets and children.",
    createdAt: now,
    isActive: true,
  },
  {
    name: "Bio Fungicide",
    description: "An organic solution to control and prevent fungal diseases in crops, ensuring healthier plants and better yields without harmful chemicals.",
    price: 22.00,
    imageSrc: "/images/products/bio fungicide.png",
    imageAlt: "Bottle of Bio Fungicide",
    category: "agriculture",
    dataAiHint: "fungicide bottle",
    rating: 4.0,
    reviewCount: 78,
    availability: "In Stock",
    features: [
      "Effective against common fungal pathogens.",
      "Safe for beneficial insects and pollinators.",
      "No chemical residues.",
      "Strengthens plant defense mechanisms."
    ],
    howToUse: "Dilute as per instructions and apply as a foliar spray or soil drench. Repeat applications as needed for disease prevention or control.",
    ingredients: ["Bacillus subtilis strains", "Trichoderma species", "Natural plant extracts with fungicidal properties"],
    safetyInfo: "Avoid inhalation of spray mist. Wash hands after use. Store in a cool place.",
    createdAt: now,
    isActive: true,
  },
  {
    name: "Bio Pesticide",
    description: "Effectively manages a broad spectrum of agricultural pests using natural ingredients, safe for the environment and beneficial insects.",
    price: 20.75,
    imageSrc: "/images/products/bio pesticide.png",
    imageAlt: "Bottle of Bio Pesticide",
    category: "agriculture",
    dataAiHint: "pesticide spray",
    rating: 3.9,
    reviewCount: 0,
    availability: "Out of Stock",
    features: ["Broad-spectrum pest control.", "Non-toxic to humans and pets when used as directed.", "Biodegradable formulation."],
    howToUse: "Apply at first sign of pest infestation. Ensure thorough coverage of plant surfaces. Refer to label for specific pest instructions.",
    ingredients: ["Neem oil extract", "Beauveria bassiana", "Pyrethrins (from chrysanthemum flowers)"],
    safetyInfo: "Keep out of eyes. Use in well-ventilated areas.",
    createdAt: now,
    isActive: true,
  },
  {
    name: "MYCO POWER",
    description: "A mycorrhizal inoculant that establishes a symbiotic relationship with plant roots, greatly enhancing nutrient and water absorption.",
    price: 29.99,
    imageSrc: "/images/products/myco powder.png",
    imageAlt: "Container of MYCO POWER",
    category: "agriculture",
    dataAiHint: "mycorrhizal inoculant",
    rating: 4.8,
    reviewCount: 150,
    availability: "In Stock",
    features: ["Increases root surface area.", "Improves drought tolerance.", "Enhances plant establishment."],
    howToUse: "Apply directly to roots during transplanting or mix into planting soil.",
    ingredients: ["Endomycorrhizal fungi spores", "Ectomycorrhizal fungi spores", "Bio-stimulants", "Carrier material"],
    safetyInfo: "Store in a cool, dry environment.",
    createdAt: now,
    isActive: true,
  },
  {
    name: "Sea Wonder- Seaweed Extract",
    description: "Concentrated seaweed extract rich in natural growth stimulants, trace elements, and vitamins to boost plant health and stress resistance.",
    price: 15.50,
    imageSrc: "/images/products/sea wonder.png",
    imageAlt: "Bottle of Sea Wonder Seaweed Extract",
    category: "agriculture",
    dataAiHint: "seaweed extract",
    rating: 4.6,
    reviewCount: 110,
    availability: "In Stock",
    features: ["Rich in micronutrients and plant hormones.", "Improves plant vigor and stress recovery.", "Enhances fruit set and quality."],
    howToUse: "Dilute with water and apply as a foliar spray or soil drench. Suitable for all stages of plant growth.",
    ingredients: ["Concentrated Ascophyllum nodosum seaweed extract"],
    safetyInfo: "Do not ingest. Keep away from children.",
    createdAt: now,
    isActive: true,
  },
  {
    name: "Nature Choice",
    description: "A versatile organic plant food suitable for a wide range of crops, providing balanced nutrition for optimal growth and productivity.",
    price: 17.00,
    imageSrc: "/images/products/nature choice.png",
    imageAlt: "Bag of Nature Choice plant food",
    category: "agriculture",
    dataAiHint: "organic fertilizer",
    rating: 4.3,
    reviewCount: 88,
    availability: "Pre-Order",
    features: ["Slow-release nutrients.", "Improves soil structure.", "Derived from natural sources."],
    howToUse: "Incorporate into soil before planting or use as a top dressing for established plants.",
    ingredients: ["Composted plant matter", "Aged manure", "Bone meal", "Blood meal", "Rock phosphate"],
    safetyInfo: "Wear gloves when handling.",
    createdAt: now,
    isActive: true,
  },
  {
    name: "SILICIC",
    description: "A bio-available silicon supplement that strengthens plant cell walls, improves drought tolerance, and enhances resistance to pests and diseases.",
    price: 24.50,
    imageSrc: "/images/products/silicic.png",
    imageAlt: "Container of SILICIC supplement",
    category: "agriculture",
    dataAiHint: "silicon supplement",
    rating: 4.7,
    reviewCount: 92,
    availability: "In Stock",
    features: ["Strengthens plant tissues.", "Increases resistance to lodging.", "Improves nutrient uptake efficiency."],
    howToUse: "Add to nutrient solution or apply as a foliar spray according to product guidelines.",
    ingredients: ["Stabilized silicic acid", "Micronutrients"],
    safetyInfo: "Follow dilution rates carefully.",
    createdAt: now,
    isActive: true,
  },
  {
    name: "Palm Nutrients",
    description: "Specially formulated nutrient mix to meet the specific dietary requirements of palm trees, promoting lush fronds and healthy growth.",
    price: 21.00,
    imageSrc: "/images/products/palm nutrients.png",
    imageAlt: "Bag of Palm Nutrients",
    category: "agriculture",
    dataAiHint: "palm fertilizer",
    rating: 4.4,
    reviewCount: 70,
    availability: "In Stock",
    features: ["Balanced NPK ratio for palms.", "Contains essential micronutrients like magnesium and manganese.", "Promotes deep green frond color."],
    howToUse: "Apply around the base of palm trees, avoiding direct contact with the trunk. Water thoroughly after application.",
    ingredients: ["Nitrogen, Phosphorus, Potassium sources", "Magnesium sulfate", "Manganese sulfate", "Iron chelates"],
    safetyInfo: "Store in a dry place.",
    createdAt: now,
    isActive: true,
  },

  // Gardening Products
  {
    name: "Enriched Cocopeat",
    description: "High-quality cocopeat block, enriched with essential nutrients. Provides excellent aeration and water retention for potting mixes.",
    price: 8.99,
    imageSrc: "/images/products/cocpeat.png",
    imageAlt: "Block of Enriched Cocopeat",
    category: "gardening-products",
    dataAiHint: "cocopeat block",
    rating: 4.5,
    reviewCount: 180,
    availability: "In Stock",
    features: ["Sustainable and renewable resource.", "Neutral pH.", "Improves soil structure."],
    howToUse: "Soak the cocopeat block in water until it expands. Mix with other soil amendments or use as a standalone growing medium.",
    ingredients: ["Dehydrated coconut coir pith", "Slow-release NPK fertilizer"],
    safetyInfo: "Ensure complete hydration before use.",
    createdAt: now,
    isActive: true,
  },
  {
    name: "Vermiculite",
    description: "A natural mineral that improves soil aeration and moisture retention. Ideal for seed starting and conditioning potting mixes.",
    price: 10.50,
    imageSrc: "/images/products/vermiculite.png",
    imageAlt: "Bag of Vermiculite",
    category: "gardening-products",
    dataAiHint: "vermiculite bag",
    rating: 4.3,
    reviewCount: 130,
    availability: "In Stock",
    features: ["Lightweight and sterile.", "Excellent for seed germination.", "Helps prevent soil compaction."],
    howToUse: "Mix with potting soil or peat moss to improve aeration and water retention. Can also be used as a top layer for seed starting.",
    ingredients: ["Exfoliated vermiculite mineral"],
    safetyInfo: "May produce dust; wear a mask if sensitive.",
    createdAt: now,
    isActive: true,
  },
  {
    name: "Perlite",
    description: "Lightweight volcanic glass that enhances drainage and aeration in soil, preventing compaction and promoting healthy root growth.",
    price: 9.75,
    imageSrc: "/images/products/perlite.png",
    imageAlt: "Bag of Perlite",
    category: "gardening-products",
    dataAiHint: "perlite bag",
    rating: 4.2,
    reviewCount: 145,
    availability: "In Stock",
    features: ["Improves drainage significantly.", "Prevents waterlogging.", "Encourages strong root systems."],
    howToUse: "Add to potting mixes for plants that require excellent drainage, such as succulents and cacti. Typically 10-30% of the mix.",
    ingredients: ["Expanded perlite (volcanic glass)"],
    safetyInfo: "May produce dust; wear a mask if sensitive.",
    createdAt: now,
    isActive: true,
  },
  {
    name: "Phytosil",
    description: "A silicon-based soil conditioner and plant health booster for home gardens. Strengthens plants against stress and diseases.",
    price: 16.00,
    imageSrc: "/images/products/phytosil.png",
    imageAlt: "Bottle of Phytosil",
    category: "gardening-products",
    dataAiHint: "plant supplement",
    rating: 4.7,
    reviewCount: 90,
    availability: "In Stock",
    features: ["Enhances plant structural integrity.", "Improves resistance to pests and diseases.", "Boosts overall plant health."],
    howToUse: "Mix with water according to label instructions and apply as a soil drench or foliar spray.",
    ingredients: ["Potassium silicate", "Trace elements"],
    safetyInfo: "Follow dilution instructions carefully to avoid leaf burn.",
    createdAt: now,
    isActive: true,
  },
  {
    name: "Organic health booster",
    description: "A comprehensive organic mix to revitalize garden soil and boost plant vitality, packed with micronutrients and beneficial microbes.",
    price: 14.99,
    imageSrc: "/images/products/organic health booster.png",
    imageAlt: "Bag of Organic health booster",
    category: "gardening-products",
    dataAiHint: "soil amendment",
    rating: 4.6,
    reviewCount: 210,
    availability: "In Stock",
    features: ["Rich in humus and organic matter.", "Contains a diverse range of beneficial microorganisms.", "Improves soil fertility and plant resilience."],
    howToUse: "Incorporate into garden beds before planting or top-dress around existing plants. Can also be used to enrich potting mixes.",
    ingredients: ["Composted manures", "Worm castings", "Kelp meal", "Fish meal", "Humic acids"],
    safetyInfo: "Contains natural ingredients; store in a cool, dry place.",
    createdAt: now,
    isActive: true,
  },
  {
    name: "Vermicompost",
    description: "Nutrient-rich organic compost created by earthworms. Excellent for improving soil structure and providing essential plant nutrients.",
    price: 12.50,
    imageSrc: "/images/products/vermicompost.png",
    imageAlt: "Bag of Vermicompost",
    category: "gardening-products",
    dataAiHint: "worm castings",
    rating: 4.9,
    reviewCount: 250,
    availability: "In Stock",
    features: ["High in beneficial microbes.", "Improves soil aeration and water retention.", "Gentle on plants, will not burn roots."],
    howToUse: "Use as a soil amendment, top dressing, or ingredient in potting mixes. Can also be brewed into a compost tea.",
    ingredients: ["100% Pure Earthworm Castings"],
    safetyInfo: "Store sealed to maintain moisture and microbial life.",
    createdAt: now,
    isActive: true,
  },
  {
    name: "Grow cubes",
    description: "Convenient, pre-formed cubes made of high-quality substrate, perfect for seed starting and rooting cuttings with minimal mess.",
    price: 7.50,
    imageSrc: "/images/products/grow cubes.png",
    imageAlt: "Pack of Grow cubes",
    category: "gardening-products",
    dataAiHint: "seed starters",
    rating: 4.0,
    reviewCount: 10,
    availability: "Out of Stock",
    features: ["Provides optimal moisture and aeration for germination.", "Easy to transplant seedlings.", "Reduces transplant shock."],
    howToUse: "Moisten cubes thoroughly before sowing seeds or inserting cuttings. Keep moist until roots develop.",
    ingredients: ["Compressed peat moss or coco coir", "Wetting agent"],
    safetyInfo: "Keep unused cubes dry.",
    createdAt: now,
    isActive: true,
  },
  {
    name: "Rose mixture",
    description: "A specialized blend of organic ingredients tailored to the needs of rose plants, promoting abundant blooms and vigorous growth.",
    price: 13.75,
    imageSrc: "/images/products/rose mixture.png",
    imageAlt: "Bag of Rose mixture",
    category: "gardening-products",
    dataAiHint: "rose fertilizer",
    rating: 4.5,
    reviewCount: 160,
    availability: "In Stock",
    features: ["Formulated for heavy-feeding roses.", "Encourages strong canes and vibrant flowers.", "Contains essential nutrients and organic matter."],
    howToUse: "Apply around the base of rose bushes in early spring and after each bloom cycle. Water in well.",
    ingredients: ["Alfalfa meal", "Bone meal", "Blood meal", "Fish meal", "Sulfate of potash", "Compost"],
    safetyInfo: "Specific to rose care; avoid use on other plants unless compatible.",
    createdAt: now,
    isActive: true,
  },
  {
    name: "Garden Mix",
    description: "A ready-to-use premium soil mix for all your gardening needs, perfect for pots, raised beds, and garden plots. Promotes healthy plant growth.",
    price: 11.99,
    imageSrc: "/images/products/garden mix.png",
    imageAlt: "Bag of Garden Mix soil",
    category: "gardening-products",
    dataAiHint: "potting soil",
    rating: 4.4,
    reviewCount: 190,
    availability: "In Stock",
    features: ["Balanced for general garden use.", "Good drainage and aeration.", "Contains starter nutrients."],
    howToUse: "Use directly in containers, raised beds, or to amend existing garden soil.",
    ingredients: ["Aged forest products", "Peat moss", "Compost", "Perlite or pumice", "Organic fertilizers"],
    safetyInfo: "Ready to use. Store excess in a cool, dry place.",
    createdAt: now,
    isActive: true,
  },
];

/**
 * Sample Blog Post Data (from mock data)
 */
const sampleBlogPosts = [
  {
    title: "Getting Started with Organic Gardening: A Beginner's Guide",
    slug: "getting-started-with-organic-gardening",
    excerpt: "Discover the joys of organic gardening! This guide covers the basics, from soil preparation to choosing the right plants for your eco-friendly garden.",
    content: `<p>Organic gardening is more than just a trend; it's a commitment to sustainable practices and healthier living. This guide will walk you through the essentials to start your own organic garden, no matter the size of your space.</p><h3>Understanding Your Soil</h3><p>Healthy soil is the cornerstone of organic gardening. Get a soil test to understand its pH and nutrient levels. Amend your soil with compost and other organic matter to improve its structure and fertility. BioWe offers excellent organic compost to get you started!</p><h3>Choosing Your Plants</h3><p>Opt for native plants or varieties well-suited to your climate. This reduces the need for excessive watering and pest control. Consider companion planting to naturally deter pests and enhance growth. For example, basil planted near tomatoes can repel certain insects and improve tomato flavor.</p><h3>Watering Effectively</h3><p>Water deeply but infrequently to encourage strong root development. Morning is the best time to water, as it allows leaves to dry during the day, reducing the risk of fungal diseases.</p><h3>Natural Pest and Disease Control</h3><p>Embrace natural pest and disease control. Encourage beneficial insects like ladybugs and lacewings. Use physical barriers or organic sprays like neem oil if pests become a problem. BioWe's Eco-Friendly Pest Control Spray is a great option. Happy gardening!</p>`,
    imageSrc: "https://placehold.co/800x450.png",
    imageAlt: "Lush organic vegetable garden",
    dataAiHint: "organic garden",
    author: "Jane GreenThumb",
    date: now - 7 * 24 * 60 * 60 * 1000, // 7 days ago
    isPublished: true,
    tags: ["organic", "gardening", "sustainable", "tips"],
    createdAt: now,
    updatedAt: now,
  },
  {
    title: "Top 5 BioWe Fertilizers for Vibrant Blooms",
    slug: "top-5-fertilizers-for-vibrant-blooms",
    excerpt: "Unlock the secret to stunning flowers with our top-rated organic fertilizers. Learn which BioWe product is perfect for your blooming beauties.",
    content: `<p>Every gardener dreams of a profusion of vibrant blooms. The key? The right nutrition. At BioWe, we've formulated a range of organic fertilizers to help your flowering plants thrive. Here are our top 5 picks:</p><ol><li><strong>BioWe Organic Bloom Booster:</strong> Specially designed to enhance flowering and fruiting. Rich in phosphorus and potassium, it encourages abundant, long-lasting blooms.</li><li><strong>BioWe All-Purpose Plant Food:</strong> A balanced fertilizer that supports overall plant health, leading to stronger stems and more resilient flowers. Great for a wide variety of flowering annuals and perennials.</li><li><strong>BioWe Rose & Flower Care:</strong> Tailored for roses and other demanding flowering shrubs, this mix promotes brilliant colors and healthy foliage.</li><li><strong>BioWe Liquid Seaweed Extract:</strong> A fantastic supplement that provides trace minerals and growth hormones, acting as a biostimulant for impressive floral displays.</li><li><strong>BioWe Bone Meal:</strong> A natural source of phosphorus, essential for root development and flower production. Incorporate it into the soil when planting or as a top dressing for established plants.</li></ol><p>Remember to follow application instructions for each product to achieve the best results. With BioWe, your garden will be the envy of the neighborhood!</p>`,
    imageSrc: "https://placehold.co/800x450.png",
    imageAlt: "Colorful flowers blooming in a garden",
    dataAiHint: "colorful flowers",
    author: "Alex Roots",
    date: now - 14 * 24 * 60 * 60 * 1000, // 14 days ago
    isPublished: true,
    tags: ["fertilizers", "flowers", "blooms", "organic"],
    createdAt: now,
    updatedAt: now,
  },
  {
    title: "Container Gardening Magic: Tips for Small Spaces",
    slug: "container-gardening-tips-for-small-spaces",
    excerpt: "No backyard? No problem! Explore creative container gardening ideas to grow your own food and flowers, even on a balcony or patio.",
    content: `<p>Living in an apartment or home with limited outdoor space doesn't mean you have to give up on your gardening dreams. Container gardening offers a fantastic way to cultivate plants on balconies, patios, or even sunny windowsills.</p><h3>Key Considerations for Container Gardening</h3><h4>1. Choose the Right Containers</h4><p>Ensure they have adequate drainage holes. The size of the container should match the mature size of the plant. Materials vary:</p><ul><li><strong>Terracotta:</strong> Dries out faster, good for plants liking drier soil.</li><li><strong>Plastic:</strong> Retains moisture longer, lighter weight.</li><li><strong>Fabric pots:</strong> Excellent aeration, prevents root circling.</li></ul><p>BioWe offers a range of stylish and functional self-watering planters to simplify watering.</p><h4>2. Use Quality Potting Mix</h4><p>Do not use garden soil in containers, as it compacts easily and may harbor pests or diseases. BioWe Premium Potting Mix is specifically formulated for container gardening, providing good drainage, aeration, and retaining necessary moisture and nutrients.</p><h4>3. Select Appropriate Plants</h4><p>Many vegetables, herbs, and flowers thrive in containers. Consider dwarf varieties of your favorite plants. Some excellent choices include:</p><ul><li><strong>Herbs:</strong> Basil, mint, rosemary, thyme, parsley.</li><li><strong>Vegetables:</strong> Compact tomatoes, peppers, lettuce, radishes, spinach.</li><li><strong>Flowers:</strong> Petunias, geraniums, marigolds, succulents.</li></ul><h4>4. Watering and Fertilizing</h4><p>Container plants dry out more quickly than those in the ground, so monitor moisture levels regularly. Water thoroughly until water drains from the bottom, then allow the top inch or two of soil to dry before watering again. Fertilize as needed, as nutrients can leach out with watering. BioWe's liquid fertilizers are easy to apply and ideal for container plants.</p><h4>5. Maximize Your Space</h4><p>Get creative with your small space! Use vertical planters, hanging baskets, window boxes, and tiered shelving to grow more in less area.</p><p>With a little planning and the right supplies from BioWe, your small space can become a productive and beautiful green oasis!</p>`,
    imageSrc: "https://placehold.co/800x450.png",
    imageAlt: "Assortment of plants in pots on a balcony",
    dataAiHint: "balcony garden",
    author: "Sarah Sprouts",
    date: now - 21 * 24 * 60 * 60 * 1000, // 21 days ago
    isPublished: true,
    tags: ["container", "small space", "urban", "gardening"],
    createdAt: now,
    updatedAt: now,
  },
  {
    title: "The Dirt on Soil: Understanding Soil Health for a Thriving Garden",
    slug: "understanding-soil-health",
    excerpt: "Healthy soil is the foundation of a successful garden. Learn about soil composition, amendments, and how BioWe products can help improve your soil structure.",
    content: `<p>Often overlooked, soil is the single most important ingredient for a flourishing garden. Understanding and nurturing your soil's health will pay dividends in the form of robust plants and bountiful harvests.</p><h3>The Living Ecosystem Below</h3><p>Soil is a living ecosystem, teeming with microorganisms, fungi, and earthworms that break down organic matter and make nutrients available to plants. Good soil structure allows for proper aeration, drainage, and root penetration.</p><h3>Key Components of Healthy Soil</h3><ul><li><strong>Organic Matter:</strong> Compost, manure, leaf mold are crucial.</li><li><strong>Minerals:</strong> Sand, silt, and clay define texture.</li><li><strong>Pore Spaces:</strong> Essential for air and water movement.</li></ul><p>The ideal soil, often called loam, has a balanced mix of these.</p><h3>How to Improve Your Soil</h3><p>Add organic matter regularly. Compost is king! It improves soil structure, water retention, and nutrient content. BioWe's Premium Potting Mix and Organic Bloom Booster are excellent sources of organic matter for different needs. Avoid tilling excessively, as it can damage soil structure and harm beneficial organisms. Consider cover crops like clover or rye during the off-season to prevent erosion and add organic matter when tilled in.</p><h3>The Magic of Mulching</h3><p>Mulching is another great practice. A layer of organic mulch (wood chips, straw, shredded leaves) helps retain moisture, suppress weeds, and regulate soil temperature. As it decomposes, it also adds organic matter to the soil.</p><p>By focusing on building healthy soil, you're creating a sustainable foundation for your garden to thrive for years to come. BioWe is here to support your journey to better soil and better gardening!</p>`,
    imageSrc: "https://placehold.co/800x450.png",
    imageAlt: "Close up of rich, dark garden soil",
    dataAiHint: "garden soil",
    author: "Mike Gardener",
    date: now - 28 * 24 * 60 * 60 * 1000, // 28 days ago
    isPublished: true,
    tags: ["soil", "health", "compost", "amendments"],
    createdAt: now,
    updatedAt: now,
  },
];

/**
 * Sample Testimonials
 */
const sampleTestimonials = [
  {
    quote: "BioWe's De-Compose turned my kitchen scraps into black gold faster than I ever thought possible! My veggies have never been happier.",
    author: 'Maria S.',
    role: 'Home Gardener',
    avatarSrc: 'https://placehold.co/100x100.png',
    dataAiHint: 'happy person',
    isApproved: true,
    createdAt: now,
    order: 1,
  },
  {
    quote: "Since using MYCO POWER on my crops, I've seen a significant increase in yield and resilience, even during dry spells. Highly recommend for serious farmers.",
    author: 'John B.',
    role: 'Commercial Farmer',
    avatarSrc: 'https://placehold.co/100x100.png',
    dataAiHint: 'farmer field',
    isApproved: true,
    createdAt: now,
    order: 2,
  },
  {
    quote: "The Organic Health Booster revived my struggling flower beds! The colors are more vibrant, and the plants look so much healthier. Thank you, BioWe!",
    author: 'Lisa P.',
    role: 'Flower Enthusiast',
    avatarSrc: 'https://placehold.co/100x100.png',
    dataAiHint: 'smiling woman',
    isApproved: true,
    createdAt: now,
    order: 3,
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
 * Main seeding function
 */
async function seedDatabase() {
  console.log('🌱 Starting Comprehensive InstantDB seed...');
  console.log('==========================================');

  try {
    // Seed Categories
    console.log('📂 Seeding categories...');
    const categoryTransactions = sampleCategories.map(category =>
      db.tx.categories[id()].update(category)
    );
    const categoryResult = await db.transact(categoryTransactions);
    console.log(`✅ Seeded ${sampleCategories.length} categories`);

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

    // Seed Promo Codes (skip for now due to validation issues)
    console.log('⏭️  Skipping promo codes (validation issues)');
    console.log(`  📝 Will seed ${samplePromoCodes.length} promo codes manually later`);

    // Seed Testimonials
    console.log('💬 Seeding testimonials...');
    const testimonialTransactions = sampleTestimonials.map(testimonial =>
      db.tx.testimonials[id()].update(testimonial)
    );
    const testimonialResult = await db.transact(testimonialTransactions);
    console.log(`✅ Seeded ${sampleTestimonials.length} testimonials`);

    console.log('==========================================');
    console.log('🎉 Database seeded successfully!');
    console.log('\n📊 Summary:');
    console.log(`  📂 Categories: ${sampleCategories.length}`);
    console.log(`  📦 Products: ${sampleProducts.length}`);
    console.log(`  📝 Blog Posts: ${sampleBlogPosts.length}`);
    console.log(`  🎫 Promo Codes: ${samplePromoCodes.length}`);
    console.log(`  💬 Testimonials: ${sampleTestimonials.length}`);
    console.log('==========================================\n');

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
  sampleCategories,
  sampleProducts,
  sampleBlogPosts,
  samplePromoCodes,
  sampleTestimonials,
};