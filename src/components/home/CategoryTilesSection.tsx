// src/components/home/CategoryTilesSection.tsx

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import type { Product } from '@/types';

interface CategoryTilesSectionProps {
  products: Product[];
}

interface CategoryInfo {
  name: string;
  imageSrc: string;
  imageAlt: string;
}

function getUniqueCategories(products: Product[]): CategoryInfo[] {
  const categoryMap = new Map<string, CategoryInfo>();
  for (const product of products) {
    if (!categoryMap.has(product.category)) {
      categoryMap.set(product.category, {
        name: product.category,
        imageSrc: product.imageSrc,
        imageAlt: product.imageAlt,
      });
    }
  }
  return Array.from(categoryMap.values());
}

export const CategoryTilesSection: React.FC<CategoryTilesSectionProps> = ({ products }) => {
  let categories = getUniqueCategories(products);
  if (categories.length < 6) {
    // Fallback: show first 6 products as tiles if not enough categories
    categories = products.slice(0, 6).map((product) => ({
      name: product.name,
      imageSrc: product.imageSrc,
      imageAlt: product.imageAlt,
    }));
  } else {
    categories = categories.slice(0, 6);
  }

  return (
    <section className="mb-4">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-2">
        <div className="flex md:grid md:grid-cols-6 gap-3 overflow-x-auto no-scrollbar">
          {categories.map((category) => (
            <Link
              key={category.name}
              href={`/products?category=${encodeURIComponent(category.name)}`}
              className="flex-shrink-0 flex flex-col items-center group rounded-2xl bg-white/90 hover:bg-white shadow-sm hover:shadow-md transition-all border border-muted/60 px-3 py-2"
              style={{ minWidth: 90, maxWidth: 120 }}
            >
              <div className="relative mb-1 h-16 w-16 rounded-full bg-muted overflow-hidden">
                <Image
                  src={category.imageSrc}
                  alt={category.imageAlt || category.name}
                  fill
                  sizes="64px"
                  className="transition-transform group-hover:scale-110"
                  style={{ objectFit: 'cover' }}
                  priority={true}
                />
              </div>
              <div className="mt-0.5 text-center w-full">
                <span className="text-[11px] md:text-sm font-medium text-foreground group-hover:text-secondary transition-colors truncate block">
                  {category.name}
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
;

export default CategoryTilesSection;
