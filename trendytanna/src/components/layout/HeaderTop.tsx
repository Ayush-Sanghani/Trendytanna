"use client";

import React from "react";
import { SocialLinks, CurrencySelector, LanguageSelector } from "@/components/common";
import { useCartStore } from "@/store/cart";
import { Heart, ShoppingBag, User, Menu } from "lucide-react";
import Link from "next/link";
import * as DropdownMenu from "@radix-ui/react-dropdown-menu";

export interface HeaderTopProps {
  message?: string;
  showSocial?: boolean;
  showCurrency?: boolean;
  showLanguage?: boolean;
}

const HeaderTop: React.FC<HeaderTopProps> = ({
  message = "Free Shipping This Week Order Over - $75",
  showSocial = true,
  showCurrency = true,
  showLanguage = true,
}) => {
  const { getTotalItems, openCart } = useCartStore();
  const cartCount = getTotalItems();

  return (
    <div className="border-b border-gray-200 bg-gray-50 py-2">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between">
          {/* Center: Message */}
          <div className="flex-1 text-center">
            <p className="text-xs font-medium uppercase text-gray-700">
              {message}
            </p>
          </div>

          {/* Right: Currency & Language (Desktop) / Mobile Actions */}
          <div className="flex items-center gap-4">

            {/* Mobile: Action Buttons */}
            <div className="flex items-center gap-2 lg:hidden">
              <DropdownMenu.Root>
                <DropdownMenu.Trigger asChild>
                  <button className="rounded p-2 text-gray-700 hover:bg-gray-100">
                    <User className="h-5 w-5" />
                  </button>
                </DropdownMenu.Trigger>
                <DropdownMenu.Portal>
                  <DropdownMenu.Content
                    className="min-w-[150px] rounded-lg border border-gray-200 bg-white p-1 shadow-lg"
                    align="end"
                  >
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
                  </DropdownMenu.Content>
                </DropdownMenu.Portal>
              </DropdownMenu.Root>

              <Link
                href="/account/wishlist"
                className="relative rounded p-2 text-gray-700 hover:bg-gray-100"
              >
                <Heart className="h-5 w-5" />
                <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-primary-600 text-xs font-semibold text-white">
                  4
                </span>
              </Link>

              <button
                onClick={openCart}
                className="relative rounded p-2 text-gray-700 hover:bg-gray-100"
              >
                <ShoppingBag className="h-5 w-5" />
                {cartCount > 0 && (
                  <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-primary-600 text-xs font-semibold text-white">
                    {cartCount}
                  </span>
                )}
              </button>

              <button className="rounded p-2 text-gray-700 hover:bg-gray-100">
                <Menu className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeaderTop;

