"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ChevronRight, X } from "lucide-react";
import { cn } from "@/lib/utils";
import Image from "next/image";

export interface Category {
  id: string;
  name: string;
  slug: string;
  icon?: string;
  image?: string;
  children?: Category[];
}

interface CategorySidebarProps {
  isOpen: boolean;
  onClose: () => void;
  categories?: Category[];
}

const CategorySidebar: React.FC<CategorySidebarProps> = ({
  isOpen,
  onClose,
  categories = [],
}) => {
  const [openCategory, setOpenCategory] = useState<string | null>(null);

  const defaultCategories: Category[] = [
    {
      id: "1",
      name: "Fashion",
      slug: "fashion",
      children: [
        { id: "1-1", name: "Men's Fashion", slug: "mens-fashion" },
        { id: "1-2", name: "Women's Fashion", slug: "womens-fashion" },
        { id: "1-3", name: "Kids Fashion", slug: "kids-fashion" },
      ],
    },
    {
      id: "2",
      name: "Electronics",
      slug: "electronics",
      children: [
        { id: "2-1", name: "Mobile Phones", slug: "mobile-phones" },
        { id: "2-2", name: "Laptops", slug: "laptops" },
        { id: "2-3", name: "Accessories", slug: "accessories" },
      ],
    },
    {
      id: "3",
      name: "Home & Garden",
      slug: "home-garden",
    },
    {
      id: "4",
      name: "Sports",
      slug: "sports",
    },
  ];

  const categoryList = categories.length > 0 ? categories : defaultCategories;

  if (!isOpen) return null;

  return (
    <>
      {/* Overlay */}
      <div
        className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Sidebar */}
      <div className="fixed left-0 top-0 z-50 h-full w-80 max-w-[85vw] bg-white shadow-xl">
        <div className="flex h-full flex-col">
          {/* Header */}
          <div className="flex items-center justify-between border-b border-gray-200 p-4">
            <h2 className="text-lg font-semibold text-gray-900">
              Categories
            </h2>
            <button
              onClick={onClose}
              className="rounded p-2 text-gray-500 hover:bg-gray-100"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Categories */}
          <div className="flex-1 overflow-y-auto p-4">
            <ul className="space-y-1">
              {categoryList.map((category) => (
                <li key={category.id}>
                  {category.children ? (
                    <>
                      <button
                        onClick={() =>
                          setOpenCategory(
                            openCategory === category.id ? null : category.id
                          )
                        }
                        className="flex w-full items-center justify-between rounded-lg px-4 py-3 text-left text-sm font-medium text-gray-700 hover:bg-gray-100"
                      >
                        <div className="flex items-center gap-3">
                          {category.icon && (
                            <Image
                              src={category.icon}
                              alt={category.name}
                              width={24}
                              height={24}
                              className="object-contain"
                            />
                          )}
                          <span>{category.name}</span>
                        </div>
                        <ChevronRight
                          className={cn(
                            "h-4 w-4 transition-transform",
                            openCategory === category.id && "rotate-90"
                          )}
                        />
                      </button>
                      {openCategory === category.id && (
                        <ul className="ml-4 mt-1 space-y-1 border-l border-gray-200 pl-4">
                          {category.children.map((child) => (
                            <li key={child.id}>
                              <Link
                                href={`/shop?category=${child.slug}`}
                                onClick={onClose}
                                className="block rounded-lg px-4 py-2 text-sm text-gray-600 hover:bg-gray-100"
                              >
                                {child.name}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      )}
                    </>
                  ) : (
                    <Link
                      href={`/shop?category=${category.slug}`}
                      onClick={onClose}
                      className="flex items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium text-gray-700 hover:bg-gray-100"
                    >
                      {category.icon && (
                        <Image
                          src={category.icon}
                          alt={category.name}
                          width={24}
                          height={24}
                          className="object-contain"
                        />
                      )}
                      <span>{category.name}</span>
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </>
  );
};

export default CategorySidebar;

