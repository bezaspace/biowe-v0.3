
import React from 'react';
import CategoryCard from './CategoryCard';

const categories = [
  {
    title: 'Bio Fertilizers',
    imageUrl: '/images/products/bio fertilizer.png',
    subtitle: 'For lush, nutrient-rich growth',
  },
  {
    title: 'Bio Pesticides',
    imageUrl: '/images/products/bio pesticide.png',
    subtitle: 'Natural protection for every crop',
  },
  {
    title: 'Vermicompost',
    imageUrl: '/images/products/vermicompost.png',
    subtitle: 'Pure worm castings for happy roots',
  },
  {
    title: 'Garden Mix',
    imageUrl: '/images/products/garden mix.png',
    subtitle: 'Ready-to-use mix for any pot or bed',
  },
];

const CategorySection: React.FC = () => {
  return (
    <section className="mb-16">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold tracking-tight text-secondary">Shop by Category</h2>
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {categories.map((category, index) => (
            <CategoryCard
              key={index}
              title={category.title}
              imageUrl={category.imageUrl}
              subtitle={category.subtitle}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default CategorySection;
