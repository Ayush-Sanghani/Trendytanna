"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Heart, ShoppingCart, Eye } from "lucide-react";
import { Price, Rating, DiscountBadge } from "@/components/common";
import { Button } from "@/components/ui";
import { useCartStore } from "@/store/cart";
import { cn } from "@/lib/utils";
import toast from "react-hot-toast";

export interface Product {
  id: string;
  name: string;
  slug: string;
  price: number;
  originalPrice?: number;
  image: string;
  rating?: number;
  reviewCount?: number;
  inStock?: boolean;
  isNew?: boolean;
  isFeatured?: boolean;
}

interface ProductCardProps {
  product: Product;
  variant?: "default" | "compact";
  showQuickView?: boolean;
  className?: string;
}

const ProductCard: React.FC<ProductCardProps> = ({
  product,
  variant = "default",
  showQuickView = true,
  className,
}) => {
  const { addItem } = useCartStore();

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addItem({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
    });
    toast.success(`${product.name} added to cart`);
  };

  const discount =
    product.originalPrice && product.originalPrice > product.price
      ? Math.round(
          ((product.originalPrice - product.price) / product.originalPrice) * 100
        )
      : 0;

  if (variant === "compact") {
    return (
      <Link
        href={`/product/${product.slug}`}
        className={cn(
          "group flex gap-4 rounded-lg border border-gray-200 bg-white p-4 transition-shadow hover:shadow-md",
          className
        )}
      >
        <div className="relative h-24 w-24 flex-shrink-0 overflow-hidden rounded">
          <Image
            src={product.image}
            alt={product.name}
            fill
            className="object-cover"
          />
        </div>
        <div className="flex flex-1 flex-col justify-between">
          <div>
            <h3 className="mb-1 text-sm font-medium text-gray-900 line-clamp-2">
              {product.name}
            </h3>
            {product.rating && (
              <Rating rating={product.rating} size="sm" showValue />
            )}
          </div>
          <Price
            amount={product.price}
            originalAmount={product.originalPrice}
            size="sm"
          />
        </div>
      </Link>
    );
  }

  return (
    <div
      className={cn(
        "group relative rounded-lg border border-gray-200 bg-white transition-shadow hover:shadow-lg",
        className
      )}
    >
      <Link href={`/product/${product.slug}`}>
        <div className="relative aspect-square overflow-hidden rounded-t-lg">
          <Image
            src={product.image}
            alt={product.name}
            fill
            className="object-cover transition-transform duration-300 group-hover:scale-105"
          />
          {discount > 0 && (
            <div className="absolute left-2 top-2 z-10">
              <DiscountBadge discount={discount} />
            </div>
          )}
          {product.isNew && (
            <div className="absolute right-2 top-2 z-10">
              <span className="rounded-full bg-green-500 px-2 py-1 text-xs font-semibold text-white">
                New
              </span>
            </div>
          )}
          {!product.inStock && (
            <div className="absolute inset-0 flex items-center justify-center bg-black/50">
              <span className="rounded bg-white px-4 py-2 text-sm font-semibold text-gray-900">
                Out of Stock
              </span>
            </div>
          )}
          {/* Hover Actions */}
          <div className="absolute bottom-4 left-1/2 flex -translate-x-1/2 gap-2 opacity-0 transition-opacity group-hover:opacity-100">
            <Button
              size="sm"
              variant="primary"
              onClick={handleAddToCart}
              disabled={!product.inStock}
              className="rounded-full"
            >
              <ShoppingCart className="h-4 w-4" />
            </Button>
            {showQuickView && (
              <Button
                size="sm"
                variant="secondary"
                className="rounded-full"
                onClick={(e) => {
                  e.preventDefault();
                  // TODO: Implement quick view
                }}
              >
                <Eye className="h-4 w-4" />
              </Button>
            )}
            <Button
              size="sm"
              variant="ghost"
              className="rounded-full"
              onClick={(e) => {
                e.preventDefault();
                // TODO: Implement wishlist
                toast.success("Added to wishlist");
              }}
            >
              <Heart className="h-4 w-4" />
            </Button>
          </div>
        </div>
        <div className="p-4">
          <h3 className="mb-2 text-sm font-medium text-gray-900 line-clamp-2">
            {product.name}
          </h3>
          {product.rating && (
            <div className="mb-2">
              <Rating
                rating={product.rating}
                size="sm"
                showValue
                readonly
              />
              {product.reviewCount && (
                <span className="ml-1 text-xs text-gray-500">
                  ({product.reviewCount})
                </span>
              )}
            </div>
          )}
          <Price
            amount={product.price}
            originalAmount={product.originalPrice}
            size="md"
          />
        </div>
      </Link>
    </div>
  );
};

export default ProductCard;

