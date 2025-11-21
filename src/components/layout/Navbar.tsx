"use client";

import Link from 'next/link';
import Image from 'next/image';
import { useEffect, useState, Suspense } from 'react';
import { ShoppingBag, Menu, User } from 'lucide-react';
import { useSearch } from '@/lib/search';
import { useCart } from '@/context/CartContext';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { GoogleOAuthButton } from '@/components/auth/GoogleOAuthButton';
import { UserMenu } from '@/components/auth/UserMenu';
import { useAuth } from '@/hooks/useAuth';
import { SearchInput } from '@/components/shared/SearchInput';
import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";

export function Navbar() {
  const { getCartItemCount } = useCart();
  const { user, isLoading } = useAuth();
  const pathname = usePathname();
  const cartItemCount = getCartItemCount();
  const [isOpen, setIsOpen] = useState(false);

  // Debug logs
  console.log('Navbar - Auth State:', { user, isLoading });

  const navLinks = [
    { href: '/', label: 'Home' },
    { href: '/about', label: 'About Us' },
    { href: '/products', label: 'Products' },
    { href: '/blog', label: 'Blog' },
    { href: '/contact', label: 'Contact Us' },
  ];

  const getIsActive = (currentPathname: string, linkHref: string): boolean => {
    if (linkHref === '/') {
      return currentPathname === '/';
    }
    // For other links like /products, /blog, /about
    // Check for exact match or if it's a parent route of the current path
    if (currentPathname === linkHref) {
      return true;
    }
    // Check for child routes, e.g. /products/item1 for link /products or /blog/post-slug for link /blog
    if (currentPathname.startsWith(`${linkHref}/`)) {
      return true;
    }
    return false;
  };

  return (
    <header className="bg-background/95 backdrop-blur sticky top-0 z-50 shadow-sm border-b border-muted/60">
      <div className="hidden md:block bg-secondary text-secondary-foreground text-xs py-2">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
          <span>Free delivery on orders above 499</span>
          <span className="hidden lg:inline">Special savings on BioWe gardening essentials</span>
          <span>Fast, reliable dispatch</span>
        </div>
      </div>
      <nav className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Mobile Menu */}
          <div className="md:hidden">
            <Sheet open={isOpen} onOpenChange={setIsOpen}>
              <SheetTrigger asChild>
                <button className="p-2 text-foreground hover:text-primary transition-colors">
                  <Menu className="h-7 w-7" />
                  <span className="sr-only">Open menu</span>
                </button>
              </SheetTrigger>
              <SheetContent side="left" className="w-[300px]">
                <SheetHeader>
                  <SheetTitle>Navigation Menu</SheetTitle>
                </SheetHeader>
                <div className="space-y-6">
                  <div className="px-4">
                  </div>
                  <div className="flex flex-col space-y-4">
                    {navLinks.map((link) => (
                      <Link
                        key={link.href}
                        href={link.href}
                        onClick={() => setIsOpen(false)}
                        className={cn(
                          "text-lg hover:text-primary transition-colors px-4 py-2 rounded-md",
                          getIsActive(pathname, link.href)
                            ? "text-primary font-semibold bg-primary/10"
                            : "text-foreground"
                        )}
                      >
                        {link.label}
                      </Link>
                    ))}
                    {/* Sign In/UserMenu for mobile sidebar just below nav links */}
                    {!isLoading && (
                      <div className="flex flex-col items-start space-y-2 pt-2">
                        {user ? <UserMenu /> : <GoogleOAuthButton />}
                      </div>
                    )}
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-6">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "text-lg hover:text-primary transition-colors",
                  getIsActive(pathname, link.href)
                    ? "text-primary font-semibold" 
                    : "text-foreground"
                )}
              >
                {link.label}
              </Link>
            ))}
          </div>
          
          <div className="absolute left-1/2 -translate-x-1/2">
            <Link href="/">
              <Image 
                src="/images/products/Biowe logo.png"
                alt="BioWe Logo"
                width={120}
                height={120}
                className="object-contain"
                priority
              />
            </Link>
          </div>

          <div className="flex items-center space-x-4">
            <Suspense fallback={<div className="w-32 h-4 bg-muted rounded animate-pulse" />}>
              <SearchSection />
            </Suspense>
            
            {/* Auth Section */}
            <div className="hidden md:block">
              {!isLoading && (user ? <UserMenu /> : <GoogleOAuthButton />)}
            </div>
            
            <Link href="/cart" className="relative flex items-center text-foreground hover:text-primary transition-colors p-2">
              <ShoppingBag className="h-7 w-7" />
              <Suspense fallback={<div className="absolute -top-1 -right-1 h-5 w-5 bg-red-500 rounded-full" />}>
                {cartItemCount > 0 && (
                  <Badge variant="destructive" className="absolute -top-1 -right-1 h-5 w-5 flex items-center justify-center rounded-full text-xs">
                    {cartItemCount}
                  </Badge>
                )}
              </Suspense>
              <span className="sr-only">View shopping cart</span>
            </Link>
          </div>
        </div>
      </nav>
    </header>
  );
}

// Search section wrapped in Suspense to fix useSearchParams issue
function SearchSection() {
  const { search, setSearch } = useSearch();
  const [searchQuery, setSearchQuery] = useState(search);

  useEffect(() => {
    setSearchQuery(search);
  }, [search]);

  const handleSearch = (query: string) => {
    setSearchQuery(query);
    setSearch(query);
  };

  return (
    <div className="hidden md:flex items-center space-x-4">
      <SearchInput 
        value={searchQuery}
        onChange={handleSearch}
        placeholder="Search products..."
        variant="navbar"
        className="w-64"
      />
    </div>
  );
}
