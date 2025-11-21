
import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { ProductList } from '@/components/products/ProductList';
import { mockTestimonials, mockBlogPosts, mockProducts } from '@/lib/mock-data';
import type { Product, Testimonial, BlogPost } from '@/types';
import { ChevronRight, Leaf, ShieldCheck, Smile, Truck, MessageSquareQuote, Rss } from 'lucide-react';
import { TestimonialsCarousel } from '@/components/home/TestimonialsCarousel';
import { BlogPostsCarousel } from '@/components/blog/BlogPostsCarousel'; // Import BlogPostsCarousel
import CategoryTilesSection from '@/components/home/CategoryTilesSection';
import CategorySection from '@/components/home/CategorySection';

import { headers } from 'next/headers';

async function getFeaturedProducts(): Promise<Product[]> {
  const h = await headers();
  const host = h.get('host');
  const protocol = host?.startsWith('localhost') ? 'http' : 'https';
  const baseUrl = `${protocol}://${host}`;
  const res = await fetch(`${baseUrl}/api/products`, {
    cache: 'no-store',
  });
  
  if (!res.ok) {
    console.error('Failed to fetch products:', res.status, res.statusText);
    return []; // Return empty array on error
  }
  
  const data = await res.json();
  
  // Ensure data is an array before calling slice
  if (!Array.isArray(data)) {
    console.error('Expected array but got:', typeof data, data);
    return []; // Return empty array if not an array
  }
  
  return data.slice(0, 9);
}

async function getTestimonials(): Promise<Testimonial[]> {
  return Promise.resolve(mockTestimonials); // Show all testimonials for carousel
}

async function getRecentBlogPosts(): Promise<BlogPost[]> {
  return Promise.resolve(mockBlogPosts.slice(0, 2)); // Show first 2 blog posts
}

// Hero Section Component
function HeroSection() {
  return (
    <section className="mt-4 mb-6">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-green-50 via-emerald-50 to-amber-50 dark:from-green-900 dark:via-emerald-950 dark:to-amber-900 shadow-lg">
          <div className="absolute -left-24 -top-24 h-64 w-64 rounded-full bg-secondary/10 blur-3xl" />
          <div className="absolute -right-24 -bottom-24 h-64 w-64 rounded-full bg-primary/20 blur-3xl" />
          <div className="relative z-10 grid gap-8 px-6 py-8 sm:px-10 sm:py-10 lg:grid-cols-12 lg:items-center lg:gap-10">
            <div className="space-y-4 text-center lg:text-left lg:col-span-6">
              <div className="inline-flex items-center gap-2 rounded-full bg-white/80 px-3 py-1 text-xs font-medium text-secondary shadow-sm">
                <Leaf className="h-4 w-4" />
                <span>Premium bio-inputs for every garden</span>
              </div>
              <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold leading-tight tracking-tight">
                Thoda pyaar,{" "}
                <span className="text-secondary">thoda khaad</span>.
                <br />
                <span className="text-primary">All from BioWe.</span>
              </h1>
              <p className="text-sm sm:text-base text-muted-foreground max-w-xl mx-auto lg:mx-0">
                From balcony pots to full-scale farms, BioWe brings science-backed, eco-friendly nutrition to every plant in your space.
              </p>
              <div className="flex flex-col sm:flex-row justify-center lg:justify-start items-center gap-2 sm:gap-3">
                <Button size="lg" asChild className="shadow-md hover:shadow-lg transition-shadow w-full sm:w-auto">
                  <Link href="/products">Shop BioWe Products</Link>
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  asChild
                  className="bg-white/80 hover:bg-white shadow-sm hover:shadow-md transition-shadow w-full sm:w-auto"
                >
                  <Link href="/contact">Get Growing Advice</Link>
                </Button>
              </div>
            </div>
            <div className="relative lg:col-span-6 h-56 sm:h-64 lg:h-72">
              <div className="absolute inset-4 rounded-2xl bg-white/80 shadow-md flex items-center justify-center overflow-hidden">
                <div className="relative h-full w-full">
                  <Image
                    src="/images/products/garden mix.png"
                    alt="Selection of BioWe products arranged together"
                    fill
                    className="object-contain"
                    priority
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function BenefitsStripSection() {
  return (
    <section className="mb-10">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid gap-4 sm:grid-cols-3">
          <div className="flex items-center gap-3 rounded-xl bg-white shadow-sm border border-muted px-4 py-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-secondary/10 text-secondary">
              <Truck className="h-5 w-5" />
            </div>
            <div className="text-sm">
              <p className="font-semibold">Fast delivery</p>
              <p className="text-xs text-muted-foreground">Quick dispatch on all BioWe orders</p>
            </div>
          </div>
          <div className="flex items-center gap-3 rounded-xl bg-white shadow-sm border border-muted px-4 py-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-secondary/10 text-secondary">
              <ShieldCheck className="h-5 w-5" />
            </div>
            <div className="text-sm">
              <p className="font-semibold">Lab-tested quality</p>
              <p className="text-xs text-muted-foreground">Safe, science-backed formulations</p>
            </div>
          </div>
          <div className="flex items-center gap-3 rounded-xl bg-white shadow-sm border border-muted px-4 py-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-secondary/10 text-secondary">
              <Smile className="h-5 w-5" />
            </div>
            <div className="text-sm">
              <p className="font-semibold">Loved by growers</p>
              <p className="text-xs text-muted-foreground">Trusted by home & pro gardeners</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// Featured Products Section Component
interface FeaturedProductsProps {
  products: Product[];
}
import { ProductCard } from '@/components/products/ProductCard';
import { Carousel, CarouselContent, CarouselItem, CarouselPrevious, CarouselNext } from '@/components/ui/carousel';

function FeaturedProductsSection({ products }: FeaturedProductsProps) {
  if (!products || products.length === 0) {
    return null;
  }

  return (
    <section className="mb-16">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-3xl font-bold tracking-tight text-secondary">Featured Products</h2>
          <Button variant="link" asChild className="text-secondary hover:text-primary">
            <Link href="/products">
              View All <ChevronRight className="ml-1 h-5 w-5" />
            </Link>
          </Button>
        </div>
        <div className="relative">
          <Carousel opts={{ align: 'start', loop: true, slidesToScroll: 3 }} className="w-full">
            <CarouselContent className="-ml-1">
              {products.map((product) => (
                <CarouselItem key={product.id} className="pl-1 basis-1/3">
                  <ProductCard product={product} />
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="hidden md:flex" />
            <CarouselNext className="hidden md:flex" />
          </Carousel>
        </div>
      </div>
    </section>
  );
}

// Why Choose Us Section Component
function WhyChooseUsSection() {
  const features = [
    {
      icon: <Leaf className="h-10 w-10 text-secondary mb-4" />,
      title: 'Direct from the Source',
      description: 'We partner directly with organic farms and ethical producers to bring you the highest quality, all-natural gardening products, ensuring your plants receive the purest nutrients.',
    },
  ];

  return (
    <section className="mb-8">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <h2 className="text-3xl font-bold tracking-tight text-center text-secondary mb-6">Why BioWe?</h2>
        <div className="grid grid-cols-1 md:grid-cols-1 gap-8">
          {features.map((feature, index) => (
            <Card key={index} className="text-center shadow-lg hover:shadow-xl transition-shadow max-w-md mx-auto">
              <CardHeader className="items-center">
                {feature.icon}
                <CardTitle className="text-xl">{feature.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">{feature.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

// Testimonials Section Component
interface TestimonialsSectionProps {
  testimonials: Testimonial[];
}
function TestimonialsSection({ testimonials }: TestimonialsSectionProps) {
  if (!testimonials || testimonials.length === 0) {
    return null;
  }
  return (
    <section className="mb-16 py-12">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-center mb-12">
           <MessageSquareQuote className="h-10 w-10 text-secondary mr-4" />
          <h2 className="text-3xl font-bold tracking-tight text-center text-secondary">
            What Our Customers Say
          </h2>
        </div>
        <div className="relative px-12 lg:px-16">
          <TestimonialsCarousel testimonials={testimonials} />
        </div>
      </div>
    </section>
  );
}

// Blog Snippets Section Component
interface BlogSnippetsSectionProps {
  posts: BlogPost[];
}
function BlogSnippetsSection({ posts }: BlogSnippetsSectionProps) {
  if (!posts || posts.length === 0) {
    return null;
  }
  return (
    <section className="mb-16 py-12">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row justify-between items-center mb-8">
          <div className="flex items-center mb-4 sm:mb-0">
            <Rss className="h-10 w-10 text-secondary mr-4" />
            <h2 className="text-3xl font-bold tracking-tight text-secondary">
              From Our Blog
            </h2>
          </div>
          <Button variant="link" asChild className="text-secondary hover:text-primary">
            <Link href="/blog">
              Read More on the Blog <ChevronRight className="ml-1 h-5 w-5" />
            </Link>
          </Button>
        </div>
        <BlogPostsCarousel posts={posts} />
      </div>
    </section>
  );
}


// Call to Action Section Component
function CallToActionSection() {
  return (
    <section className="py-16 bg-secondary text-secondary-foreground rounded-xl shadow-lg">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl font-bold mb-6">Ready to Watch Your Garden Flourish?</h2>
        <p className="text-lg text-secondary-foreground/90 max-w-xl mx-auto mb-10">
          Explore our collection of premium gardening supplies and start your journey to a greener thumb today.
        </p>
        <Button size="lg" variant="default" asChild className="bg-primary text-primary-foreground hover:bg-primary/90 shadow-md hover:shadow-lg transition-shadow">
          <Link href="/products">Start Shopping Now</Link>
        </Button>
      </div>
    </section>
  );
}


export default async function HomePage() {
  const featuredProducts = await getFeaturedProducts();
  const testimonials = await getTestimonials();
  const recentBlogPosts = await getRecentBlogPosts(); // Fetch recent blog posts

  // Use mockProducts for categories (replace with API fetch if needed)
  const allProducts: Product[] = mockProducts;

  return (
    <div>
      <CategoryTilesSection products={allProducts} />
      <HeroSection />
      <BenefitsStripSection />
      <CategorySection />
      <FeaturedProductsSection products={featuredProducts} />
      <WhyChooseUsSection />
      <TestimonialsSection testimonials={testimonials} />
      <BlogSnippetsSection posts={recentBlogPosts} /> {/* Add BlogSnippetsSection */}
      <CallToActionSection />
    </div>
  );
}
