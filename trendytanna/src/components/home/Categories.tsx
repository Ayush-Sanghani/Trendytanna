"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { cn } from "@/lib/utils";

export interface Category {
  id: string;
  name: string;
  slug: string;
  image: string;
  icon?: string;
  productCount?: number;
}

interface CategoriesProps {
  categories?: Category[];
  title?: string;
  columns?: 2 | 3 | 4 | 6;
}

const defaultCategories: Category[] = [
  {
    id: "1",
    name: "Fashion",
    slug: "fashion",
    image: "/categories/fashion.jpg",
    productCount: 250,
  },
  {
    id: "2",
    name: "Electronics",
    slug: "electronics",
    image: "/categories/electronics.jpg",
    productCount: 180,
  },
  {
    id: "3",
    name: "Home & Garden",
    slug: "home-garden",
    image: "/categories/home-garden.jpg",
    productCount: 120,
  },
  {
    id: "4",
    name: "Sports",
    slug: "sports",
    image: "/categories/sports.jpg",
    productCount: 95,
  },
  {
    id: "5",
    name: "Beauty",
    slug: "beauty",
    image: "/categories/beauty.jpg",
    productCount: 150,
  },
  {
    id: "6",
    name: "Books",
    slug: "books",
    image: "/categories/books.jpg",
    productCount: 200,
  },
];

const Categories: React.FC<CategoriesProps> = ({
  categories = defaultCategories,
  title = "Shop by Category",
  columns = 6,
}) => {
  const gridCols = {
    2: "grid-cols-2",
    3: "grid-cols-2 md:grid-cols-3",
    4: "grid-cols-2 md:grid-cols-4",
    6: "grid-cols-2 md:grid-cols-3 lg:grid-cols-6",
  };

  return (
    <section className="py-12 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="mb-8 text-center">
          <h2 className="text-3xl font-bold text-gray-900">
            {title}
          </h2>
          <p className="mt-2 text-gray-600">
            Browse our wide range of product categories
          </p>
        </div>
        <div className={cn("grid gap-4", gridCols[columns])}>
          {categories.map((category) => (
            <Link
              key={category.id}
              href={`/shop?category=${category.slug}`}
              className="group relative overflow-hidden rounded-lg bg-white shadow-sm transition-shadow hover:shadow-lg"
            >
              <div className="relative aspect-square overflow-hidden">
                <Image
                  src={category.image}
                  alt={category.name}
                  fill
                  className="object-cover transition-transform duration-300 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-4 text-white">
                  <h3 className="text-lg font-semibold">{category.name}</h3>
                  {category.productCount && (
                    <p className="text-sm text-gray-200">
                      {category.productCount} Products
                    </p>
                  )}
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Categories;

