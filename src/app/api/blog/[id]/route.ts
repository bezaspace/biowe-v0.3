import { NextRequest, NextResponse } from 'next/server';
import { adminDB } from '@/lib/instant-admin';
import { isAdmin } from '@/lib/admin';

// GET - Fetch single blog post by ID
export async function GET(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const { id } = params;
    console.log(`GET /api/blog/${id} - Fetching blog post from InstantDB`);

    // Query for the specific blog post
    const data = await adminDB.query({
      blogPosts: {
        [id]: {}
      }
    });

    // Check if blog post exists
    if (!data.blogPosts || !data.blogPosts[id]) {
      return NextResponse.json({ error: 'Blog post not found' }, { status: 404 });
    }

    const blogPost = data.blogPosts[id];
    console.log(`✅ Found blog post: ${blogPost.title}`);

    return NextResponse.json({ id, ...blogPost });
  } catch (error) {
    console.error('❌ Error fetching blog post from InstantDB:', error);
    return NextResponse.json({ error: 'Failed to fetch blog post' }, { status: 500 });
  }
}

// PUT - Update blog post
export async function PUT(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const { id } = params;
    console.log(`PUT /api/blog/${id} - Updating blog post`);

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

    // Update blog post in InstantDB
    await adminDB.transact([
      adminDB.tx.blogPosts[id].update(updateData)
    ]);

    console.log(`✅ Blog post ${id} updated successfully`);

    return NextResponse.json({ id, ...updateData });
  } catch (error) {
    console.error('❌ Error updating blog post:', error);
    return NextResponse.json({ error: 'Failed to update blog post' }, { status: 500 });
  }
}

// DELETE - Delete blog post
export async function DELETE(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const { id } = params;
    console.log(`DELETE /api/blog/${id} - Deleting blog post`);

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

    // Check if blog post exists
    const existingData = await adminDB.query({
      blogPosts: {
        [id]: {}
      }
    });

    if (!existingData.blogPosts || !existingData.blogPosts[id]) {
      return NextResponse.json({ error: 'Blog post not found' }, { status: 404 });
    }

    // Soft delete by setting isPublished to false
    await adminDB.transact([
      adminDB.tx.blogPosts[id].update({ 
        isPublished: false,
        updatedAt: Date.now()
      })
    ]);

    console.log(`✅ Blog post ${id} soft deleted successfully`);

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('❌ Error deleting blog post:', error);
    return NextResponse.json({ error: 'Failed to delete blog post' }, { status: 500 });
  }
}