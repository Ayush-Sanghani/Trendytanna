"use client";

import React, { useState } from "react";
import Link from "next/link";
import { X, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { useAuthStore } from "@/store/auth";

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
  menuItems?: Array<{
    label: string;
    href?: string;
    children?: Array<{ label: string; href: string }>;
  }>;
}

const MobileMenu: React.FC<MobileMenuProps> = ({
  isOpen,
  onClose,
  menuItems = [],
}) => {
  const { user, isAuthenticated } = useAuthStore();
  const [openSubmenu, setOpenSubmenu] = useState<string | null>(null);

  const defaultMenuItems = [
    { label: "Home", href: "/" },
    {
      label: "Categories",
      children: [
        { label: "Fashion", href: "/shop?category=fashion" },
        { label: "Electronics", href: "/shop?category=electronics" },
        { label: "Home & Garden", href: "/shop?category=home-garden" },
        { label: "Sports", href: "/shop?category=sports" },
      ],
    },
    {
      label: "Products",
      children: [
        { label: "All Products", href: "/shop" },
        { label: "New Arrivals", href: "/shop?sort=newest" },
        { label: "Best Sellers", href: "/shop?sort=bestseller" },
      ],
    },
    { label: "Blog", href: "/blog" },
    { label: "About Us", href: "/about" },
    { label: "Contact Us", href: "/contact" },
  ];

  const items = menuItems.length > 0 ? menuItems : defaultMenuItems;

  if (!isOpen) return null;

  return (
    <>
      {/* Overlay */}
      <div
        className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Menu Sidebar */}
      <div className="fixed left-0 top-0 z-50 h-full w-80 max-w-[85vw] bg-white shadow-xl">
        <div className="flex h-full flex-col">
          {/* Header */}
          <div className="flex items-center justify-between border-b border-gray-200 p-4">
            <h2 className="text-lg font-semibold text-gray-900">
              Menu
            </h2>
            <button
              onClick={onClose}
              className="rounded p-2 text-gray-500 hover:bg-gray-100"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Menu Items */}
          <div className="flex-1 overflow-y-auto">
            <nav className="p-4">
              <ul className="space-y-1">
                {items.map((item, index) => (
                  <li key={index}>
                    {item.children ? (
                      <>
                        <button
                          onClick={() =>
                            setOpenSubmenu(
                              openSubmenu === item.label ? null : item.label
                            )
                          }
                          className="flex w-full items-center justify-between rounded-lg px-4 py-3 text-left text-sm font-medium text-gray-700 hover:bg-gray-100"
                        >
                          {item.label}
                          <ChevronRight
                            className={cn(
                              "h-4 w-4 transition-transform",
                              openSubmenu === item.label && "rotate-90"
                            )}
                          />
                        </button>
                        {openSubmenu === item.label && (
                          <ul className="ml-4 mt-1 space-y-1 border-l border-gray-200 pl-4">
                            {item.children.map((child, childIndex) => (
                              <li key={childIndex}>
                                <Link
                                  href={child.href}
                                  onClick={onClose}
                                  className="block rounded-lg px-4 py-2 text-sm text-gray-600 hover:bg-gray-100"
                                >
                                  {child.label}
                                </Link>
                              </li>
                            ))}
                          </ul>
                        )}
                      </>
                    ) : (
                      <Link
                        href={item.href || "#"}
                        onClick={onClose}
                        className="block rounded-lg px-4 py-3 text-sm font-medium text-gray-700 hover:bg-gray-100"
                      >
                        {item.label}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </nav>

            {/* User Section */}
            <div className="border-t border-gray-200 p-4">
              {isAuthenticated && user ? (
                <div className="space-y-2">
                  <p className="text-sm font-medium text-gray-900">
                    {user.name}
                  </p>
                  <Link
                    href="/account/profile"
                    onClick={onClose}
                    className="block text-sm text-gray-600"
                  >
                    My Account
                  </Link>
                  <Link
                    href="/account/orders"
                    onClick={onClose}
                    className="block text-sm text-gray-600"
                  >
                    My Orders
                  </Link>
                </div>
              ) : (
                <div className="space-y-2">
                  <Link
                    href="/account/login"
                    onClick={onClose}
                    className="block text-sm font-medium text-gray-900"
                  >
                    Login
                  </Link>
                  <Link
                    href="/account/register"
                    onClick={onClose}
                    className="block text-sm text-gray-600"
                  >
                    Register
                  </Link>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default MobileMenu;

