import { NextRequest, NextResponse } from 'next/server';
import { adminDB } from '@/lib/instant-admin';
import { Product } from '@/types';

export async function POST(req: NextRequest) {
  try {
    console.log('POST /api/products/recommendations - Generating product recommendations');
    
    const cartProducts: Product[] = await req.json();

    if (!cartProducts || cartProducts.length === 0) {
      return NextResponse.json([]);
    }

    const cartProductIds = cartProducts.map(p => p.id);
    const categories = [...new Set(cartProducts.map(p => p.category))];

    if (categories.length === 0) {
      return NextResponse.json([]);
    }

    const recommendedProducts: Product[] = [];

    // Query products for each category
    for (const category of categories) {
      const data = await adminDB.query({
        products: {
          $: {
            where: { 
              category: category,
              isActive: true 
            }
          }
        }
      });

      const products = data.products || [];
      
      // Add products that are not in cart and not already recommended
      for (const productId in products) {
        const product = products[productId];
        if (!cartProductIds.includes(productId) &&
            !recommendedProducts.some(p => p.id === productId)) {
          recommendedProducts.push({
            ...product,
            id: productId
          } as Product);
        }
      }
    }

    // Return top 4 recommendations
    const finalRecommendations = recommendedProducts.slice(0, 4);
    console.log(`✅ Found ${finalRecommendations.length} recommendations`);

    return NextResponse.json(finalRecommendations);
  } catch (error) {
    console.error('❌ Error fetching recommendations:', error);
    return NextResponse.json({ error: 'Failed to fetch recommendations' }, { status: 500 });
  }
}
