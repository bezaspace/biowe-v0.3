import { NextRequest, NextResponse } from 'next/server';
import { adminDB } from '@/lib/instant-admin';
import { AppSchema } from '@/lib/instant-admin';
import { isAdmin } from '@/lib/admin';

// GET - Fetch single product by ID
export async function GET(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const { id } = params;
    console.log(`GET /api/products/${id} - Fetching product from InstantDB`);

    // Query for the specific product
    const data = await adminDB.query({
      products: {
        [id]: {}
      }
    });

    // Check if product exists
    if (!data.products || !data.products[id]) {
      return NextResponse.json({ error: 'Product not found' }, { status: 404 });
    }

    const product = data.products[id];
    console.log(`✅ Found product: ${product.name}`);

    return NextResponse.json({ id, ...product });
  } catch (error) {
    console.error('❌ Error fetching product from InstantDB:', error);
    return NextResponse.json({ error: 'Failed to fetch product' }, { status: 500 });
  }
}

// PUT - Update product
export async function PUT(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const { id } = params;
    console.log(`PUT /api/products/${id} - Updating product`);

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

    // Check if user is admin
    const admin = await isAdmin(user.id);
    if (!admin) {
      return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
    }

    // Parse and validate update data
    const body = await request.json();
    const updateData = {
      ...body,
      updatedAt: Date.now()
    };

    // Update product in InstantDB
    await adminDB.transact([
      adminDB.tx.products[id].update(updateData)
    ]);

    console.log(`✅ Product ${id} updated successfully`);

    return NextResponse.json({ id, ...updateData });
  } catch (error) {
    console.error('❌ Error updating product:', error);
    return NextResponse.json({ error: 'Failed to update product' }, { status: 500 });
  }
}

// DELETE - Delete product
export async function DELETE(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const { id } = params;
    console.log(`DELETE /api/products/${id} - Deleting product`);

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

    // Check if user is admin
    const admin = await isAdmin(user.id);
    if (!admin) {
      return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
    }

    // Check if product exists
    const existingData = await adminDB.query({
      products: {
        [id]: {}
      }
    });

    if (!existingData.products || !existingData.products[id]) {
      return NextResponse.json({ error: 'Product not found' }, { status: 404 });
    }

    // Soft delete by setting isActive to false
    await adminDB.transact([
      adminDB.tx.products[id].update({ 
        isActive: false,
        updatedAt: Date.now()
      })
    ]);

    console.log(`✅ Product ${id} soft deleted successfully`);

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('❌ Error deleting product:', error);
    return NextResponse.json({ error: 'Failed to delete product' }, { status: 500 });
  }
}
