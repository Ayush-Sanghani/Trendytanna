"use client";

import React from "react";
import Link from "next/link";
import ProductCard ,{ type Product } from "@/components/product/ProductCard";
import { Button } from "@/components/ui";
import { ArrowRight } from "lucide-react";

interface FeaturedProductsProps {
  title?: string;
  subtitle?: string;
  products?: Product[];
  showViewAll?: boolean;
  columns?: 2 | 3 | 4 | 5 | 6;
}

const defaultProducts: Product[] = [
  {
    id: "1",
    name: "Classic White T-Shirt",
    slug: "classic-white-tshirt",
    price: 29.99,
    originalPrice: 39.99,
    image: "/products/tshirt-1.jpg",
    rating: 4.5,
    reviewCount: 120,
    inStock: true,
    isNew: false,
  },
  {
    id: "2",
    name: "Wireless Headphones",
    slug: "wireless-headphones",
    price: 79.99,
    originalPrice: 99.99,
    image: "/products/headphones-1.jpg",
    rating: 4.8,
    reviewCount: 250,
    inStock: true,
    isNew: true,
  },
  {
    id: "3",
    name: "Leather Jacket",
    slug: "leather-jacket",
    price: 149.99,
    image: "/products/jacket-1.jpg",
    rating: 4.7,
    reviewCount: 89,
    inStock: true,
  },
  {
    id: "4",
    name: "Smart Watch",
    slug: "smart-watch",
    price: 199.99,
    originalPrice: 249.99,
    image: "/products/watch-1.jpg",
    rating: 4.6,
    reviewCount: 180,
    inStock: true,
  },
  {
    id: "5",
    name: "Running Shoes",
    slug: "running-shoes",
    price: 89.99,
    image: "/products/shoes-1.jpg",
    rating: 4.9,
    reviewCount: 320,
    inStock: true,
  },
  {
    id: "6",
    name: "Designer Handbag",
    slug: "designer-handbag",
    price: 129.99,
    originalPrice: 179.99,
    image: "/products/bag-1.jpg",
    rating: 4.4,
    reviewCount: 95,
    inStock: true,
  },
  {
    id: "7",
    name: "Sunglasses",
    slug: "sunglasses",
    price: 49.99,
    image: "/products/sunglasses-1.jpg",
    rating: 4.3,
    reviewCount: 150,
    inStock: true,
  },
  {
    id: "8",
    name: "Fitness Tracker",
    slug: "fitness-tracker",
    price: 59.99,
    originalPrice: 79.99,
    image: "/products/tracker-1.jpg",
    rating: 4.5,
    reviewCount: 200,
    inStock: true,
  },
];

const FeaturedProducts: React.FC<FeaturedProductsProps> = ({
  title = "Featured Products",
  subtitle = "Handpicked products just for you",
  products = defaultProducts,
  showViewAll = true,
  columns = 4,
}) => {
  const gridCols = {
    2: "grid-cols-1 md:grid-cols-2",
    3: "grid-cols-1 md:grid-cols-2 lg:grid-cols-3",
    4: "grid-cols-1 sm:grid-cols-2 lg:grid-cols-4",
    5: "grid-cols-1 sm:grid-cols-2 lg:grid-cols-5",
    6: "grid-cols-2 md:grid-cols-3 lg:grid-cols-6",
  };

  return (
    <section className="py-12">
      <div className="container mx-auto px-4">
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h2 className="text-3xl font-bold text-gray-900">
              {title}
            </h2>
            {subtitle && (
              <p className="mt-2 text-gray-600">
                {subtitle}
              </p>
            )}
          </div>
          {showViewAll && (
            <Link href="/shop">
              <Button variant="outline" className="gap-2">
                View All
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          )}
        </div>
        <div className={`grid gap-6 ${gridCols[columns]}`}>
          {products.slice(0, columns === 6 ? 6 : columns === 5 ? 5 : columns === 4 ? 8 : 6).map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedProducts;

