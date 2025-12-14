"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Logo, SearchBar } from "@/components/common";
import { useCartStore } from "@/store/cart";
import { Heart, ShoppingBag, User, Search, ArrowLeft } from "lucide-react";
import * as DropdownMenu from "@radix-ui/react-dropdown-menu";
import { useAuthStore } from "@/store/auth";

const HeaderBottom: React.FC = () => {
  const { getTotalItems, openCart } = useCartStore();
  const { user, isAuthenticated } = useAuthStore();
  const cartCount = getTotalItems();
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);

  return (
    <div className="border-b border-gray-200 bg-white py-4">
      <div className="container mx-auto px-4">
        {/* Mobile Search Mode - Only visible when search is open on mobile */}
        {mobileSearchOpen ? (
          <div className="flex items-center gap-3 lg:hidden">
            {/* Back Icon */}
            <button
              onClick={() => setMobileSearchOpen(false)}
              className="flex-shrink-0 rounded-lg p-2 text-gray-700 transition-colors hover:bg-gray-100"
              aria-label="Close search"
            >
              <ArrowLeft className="h-6 w-6" />
            </button>
            {/* Search Input */}
            <div className="flex-1">
              <SearchBar variant="compact" />
            </div>
          </div>
        ) : (
          <>
            {/* Normal Header Layout */}
            <div className="flex items-center justify-between gap-4">
              {/* Logo */}
              <div className="flex-shrink-0">
                <Logo width={120} height={40} />
              </div>

              {/* Search Bar (Desktop only) */}
              <div className="hidden flex-1 max-w-2xl lg:block">
                <SearchBar variant="default" />
              </div>

              {/* Action Buttons */}
              <div className="flex items-center gap-2">
                {/* Mobile Search Icon */}
                <button
                  onClick={() => setMobileSearchOpen(true)}
                  className="rounded-lg p-2 text-gray-700 transition-colors hover:bg-gray-100 lg:hidden"
                  aria-label="Open search"
                >
                  <Search className="h-6 w-6" />
                </button>

                {/* User Menu */}
                <DropdownMenu.Root>
                  <DropdownMenu.Trigger asChild>
                    <button className="rounded-lg p-2 text-gray-700 transition-colors hover:bg-gray-100">
                      <User className="h-6 w-6" />
                    </button>
                  </DropdownMenu.Trigger>
                  <DropdownMenu.Portal>
                    <DropdownMenu.Content
                      className="min-w-[200px] rounded-lg border border-gray-200 bg-white p-1 shadow-lg"
                      align="end"
                    >
                      {isAuthenticated && user ? (
                        <>
                          <DropdownMenu.Item asChild>
                            <Link
                              href="/account/profile"
                              className="block rounded px-3 py-2 text-sm hover:bg-gray-100"
                            >
                              My Profile
                            </Link>
                          </DropdownMenu.Item>
                          <DropdownMenu.Item asChild>
                            <Link
                              href="/account/orders"
                              className="block rounded px-3 py-2 text-sm hover:bg-gray-100"
                            >
                              My Orders
                            </Link>
                          </DropdownMenu.Item>
                          <DropdownMenu.Separator className="my-1 h-px bg-gray-200" />
                          <DropdownMenu.Item asChild>
                            <Link
                              href="/account/logout"
                              className="block rounded px-3 py-2 text-sm hover:bg-gray-100"
                            >
                              Logout
                            </Link>
                          </DropdownMenu.Item>
                        </>
                      ) : (
                        <>
                          <DropdownMenu.Item asChild>
                            <Link
                              href="/account/login"
                              className="block rounded px-3 py-2 text-sm hover:bg-gray-100"
                            >
                              Login
                            </Link>
                          </DropdownMenu.Item>
                          <DropdownMenu.Item asChild>
                            <Link
                              href="/account/register"
                              className="block rounded px-3 py-2 text-sm hover:bg-gray-100"
                            >
                              Register
                            </Link>
                          </DropdownMenu.Item>
                        </>
                      )}
                    </DropdownMenu.Content>
                  </DropdownMenu.Portal>
                </DropdownMenu.Root>

                {/* Wishlist */}
                <Link
                  href="/account/wishlist"
                  className="relative rounded-lg p-2 text-gray-700 transition-colors hover:bg-gray-100"
                >
                  <Heart className="h-6 w-6" />
                  <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-primary-600 text-xs font-semibold text-white">
                    4
                  </span>
                </Link>

                {/* Cart */}
                <button
                  onClick={openCart}
                  className="relative rounded-lg p-2 text-gray-700 transition-colors hover:bg-gray-100"
                >
                  <ShoppingBag className="h-6 w-6" />
                  {cartCount > 0 && (
                    <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-primary-600 text-xs font-semibold text-white">
                      {cartCount}
                    </span>
                  )}
                </button>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default HeaderBottom;

