"use server";

import { NextRequest, NextResponse } from 'next/server';
import { adminDB } from '@/lib/instant-admin';
import { AppSchema } from '@/lib/instant-admin';
import { id } from '@instantdb/admin';
import { isAdmin } from '@/lib/admin';

// GET - Fetch all blog posts from InstantDB
export async function GET() {
  try {
    console.log('GET /api/blog - Fetching blog posts from InstantDB');
    
    // Fetch blog posts from InstantDB (only published ones for public access)
    const data = await adminDB.query({
      blogPosts: {
        $: {
          where: { isPublished: true }
        }
      }
    });

    const { blogPosts } = data;
    console.log(`✅ Found ${blogPosts.length} published blog posts`);

    return NextResponse.json(blogPosts);
  } catch (error) {
    console.error('❌ Error fetching blog posts from InstantDB:', error);
    return NextResponse.json({ error: 'Failed to fetch blog posts' }, { status: 500 });
  }
}

// POST - Create new blog post in InstantDB
export async function POST(request: NextRequest) {
  try {
    console.log('POST /api/blog - Creating new blog post');
    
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

    // Parse and validate blog post data
    const body = await request.json();
    if (
      !body.title ||
      !body.slug ||
      !body.excerpt ||
      !body.content ||
      !body.imageSrc ||
      !body.imageAlt ||
      !body.author ||
      !body.date
    ) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }

    // Transform to InstantDB format
    const blogPostData = {
      title: body.title,
      slug: body.slug,
      excerpt: body.excerpt,
      content: body.content,
      imageSrc: body.imageSrc,
      imageAlt: body.imageAlt,
      dataAiHint: body.dataAiHint || '',
      author: body.author,
      date: body.date,
      tags: body.tags || [],
      isPublished: body.isPublished || false,
      createdAt: Date.now(),
      updatedAt: Date.now(),
    };

    // Create blog post in InstantDB
    const result = await adminDB.transact([
      adminDB.tx.blogPosts[id()].update(blogPostData)
    ]);

    console.log('✅ Blog post created successfully:', result);

    return NextResponse.json({ 
      id: result['tx-id'], 
      ...blogPostData 
    }, { status: 201 });

  } catch (error) {
    console.error('❌ Error creating blog post:', error);
    return NextResponse.json({ error: 'Failed to create blog post' }, { status: 500 });
  }
}