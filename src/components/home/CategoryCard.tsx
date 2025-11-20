
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import Image from 'next/image';
import Link from 'next/link';

interface CategoryCardProps {
  title: string;
  imageUrl: string;
  description?: string; // Make description optional
}

const CategoryCard: React.FC<CategoryCardProps & { subtitle?: string }> = ({ title, imageUrl, subtitle }) => {
  return (
    <Link href={`/products?category=${encodeURIComponent(title)}`} className="block h-full">
      <Card className="flex flex-col overflow-hidden rounded-3xl bg-white shadow-md hover:shadow-xl transition-shadow duration-300 h-full">
        <CardHeader className="p-0 relative h-48">
          <Image
            src={imageUrl}
            alt={title}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="object-cover"
          />
          <div className="absolute left-4 top-4 text-white text-lg font-semibold drop-shadow-md">
            {title}
          </div>
        </CardHeader>
        <CardContent className="pt-3 pb-4 text-center">
          {subtitle && (
            <p className="text-sm font-semibold text-secondary">
              {subtitle}
            </p>
          )}
        </CardContent>
      </Card>
    </Link>
  );
};

export default CategoryCard;
