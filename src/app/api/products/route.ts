"use server";

import { NextRequest, NextResponse } from 'next/server';
import { adminDB } from '@/lib/instant-admin';
import { AppSchema } from '@/lib/instant-admin';
import { id } from '@instantdb/admin';
import { isAdmin } from '@/lib/admin';

// GET - Fetch all products from InstantDB
export async function GET() {
  try {
    console.log('GET /api/products - Fetching products from InstantDB');
    
    // Fetch products from InstantDB
    const data = await adminDB.query({
      products: {
        $: {
          where: { isActive: true }
        }
      }
    });

    const { products } = data;
    console.log(`✅ Found ${products.length} products`);

    return NextResponse.json(products);
  } catch (error) {
    console.error('❌ Error fetching products from InstantDB:', error);
    return NextResponse.json({ error: 'Failed to fetch products' }, { status: 500 });
  }
}

// POST - Create new product in InstantDB
export async function POST(request: NextRequest) {
  try {
    console.log('POST /api/products - Creating new product');
    
    // Verify user authentication using our custom auth
    const { getCurrentUser } = await import('@/lib/auth');
    const user = await getCurrentUser();

    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    // Check if user is admin
    if (!user.isAdmin) {
      return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
    }

    // Parse and validate product data
    const body = await request.json();
    if (
      !body.name ||
      !body.description ||
      typeof body.price !== 'number' ||
      !body.imageSrc ||
      !body.imageAlt ||
      !body.category
    ) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }

    // Transform to InstantDB format
    const productData = {
      name: body.name,
      description: body.description,
      price: body.price,
      imageSrc: body.imageSrc,
      imageAlt: body.imageAlt,
      dataAiHint: body.dataAiHint || '',
      rating: body.rating || 0,
      reviewCount: body.reviewCount || 0,
      availability: body.availability || 'In Stock',
      features: body.features || [],
      howToUse: body.howToUse || '',
      ingredients: body.ingredients || '',
      safetyInfo: body.safetyInfo || '',
      category: body.category,
      createdAt: Date.now(),
      isActive: true,
    };

    // Create product in InstantDB
    const result = await adminDB.transact([
      adminDB.tx.products[id()].update(productData)
    ]);

    console.log('✅ Product created successfully:', result);

    return NextResponse.json({ 
      id: result['tx-id'], 
      ...productData 
    }, { status: 201 });

  } catch (error) {
    console.error('❌ Error creating product:', error);
    return NextResponse.json({ error: 'Failed to create product' }, { status: 500 });
  }
}
