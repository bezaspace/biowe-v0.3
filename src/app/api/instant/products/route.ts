"use server";

import { NextRequest, NextResponse } from 'next/server';
import { adminDB } from '@/lib/instant-admin';
import { AppSchema } from '@/lib/instant-admin';
import { id } from '@instantdb/admin';

// GET - Fetch all products from InstantDB
export async function GET(request: NextRequest) {
  try {
    console.log('GET /api/instant/products - Fetching products from InstantDB');
    
    // Fetch products from InstantDB
    const data = await adminDB.query({
      products: {
        $: {
          where: { isActive: true },
          order: { createdAt: 'desc' }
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
    console.log('POST /api/instant/products - Creating new product');
    
    // Get authorization header
    const authHeader = request.headers.get('authorization');
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    // Verify token and check admin permissions
    const token = authHeader.split(' ')[1];
    const user = await adminDB.auth.verifyToken(token);
    
    if (!user) {
      return NextResponse.json({ error: 'Invalid token' }, { status: 401 });
    }

    // Check if user is admin (implement your admin check logic)
    // For now, we'll assume all authenticated users can create products
    // You should implement proper admin role checking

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
      howToUse: body.howToUse || [],
      ingredients: body.ingredients || '',
      safetyInfo: body.safetyInfo || '',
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