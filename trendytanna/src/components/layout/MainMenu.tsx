"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";
import * as DropdownMenu from "@radix-ui/react-dropdown-menu";

export interface MenuItem {
  label: string;
  href?: string;
  children?: MenuItem[];
}

interface MainMenuProps {
  items: MenuItem[];
  className?: string;
}

const MainMenu: React.FC<MainMenuProps> = ({ items, className }) => {
  const [activeMenu, setActiveMenu] = useState<string | null>(null);

  const defaultMenuItems: MenuItem[] = [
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
        { label: "On Sale", href: "/shop?sort=discount" },
      ],
    },
    {
      label: "Pages",
      children: [
        { label: "About Us", href: "/about" },
        { label: "Contact Us", href: "/contact" },
        { label: "FAQ", href: "/faq" },
        { label: "Terms & Conditions", href: "/terms" },
        { label: "Privacy Policy", href: "/privacy" },
      ],
    },
    { label: "Blog", href: "/blog" },
    { label: "Hot Offers", href: "/offers" },
  ];

  const menuItems = items.length > 0 ? items : defaultMenuItems;

  return (
    <nav
      className={cn(
        "sticky top-0 z-40 border-b border-gray-200 bg-white",
        className
      )}
    >
      <div className="container mx-auto px-4">
        <div className="hidden items-center justify-between lg:flex">
          <ul className="flex items-center gap-1">
            {menuItems.map((item, index) => (
              <li key={index} className="relative">
                {item.children ? (
                  <DropdownMenu.Root
                    onOpenChange={(open) =>
                      setActiveMenu(open ? item.label : null)
                    }
                  >
                    <DropdownMenu.Trigger asChild>
                      <button
                        className={cn(
                          "flex items-center gap-1 px-4 py-4 text-sm font-medium text-gray-700 transition-colors hover:text-primary-600",
                          activeMenu === item.label && "text-primary-600"
                        )}
                      >
                        {item.label}
                        <ChevronDown className="h-4 w-4" />
                      </button>
                    </DropdownMenu.Trigger>
                    <DropdownMenu.Portal>
                      <DropdownMenu.Content
                        className="min-w-[200px] rounded-lg border border-gray-200 bg-white p-2 shadow-lg"
                        align="start"
                      >
                        {item.children.map((child, childIndex) => (
                          <DropdownMenu.Item key={childIndex} asChild>
                            <Link
                              href={child.href || "#"}
                              className="block rounded px-3 py-2 text-sm text-gray-700 hover:bg-gray-100"
                            >
                              {child.label}
                            </Link>
                          </DropdownMenu.Item>
                        ))}
                      </DropdownMenu.Content>
                    </DropdownMenu.Portal>
                  </DropdownMenu.Root>
                ) : (
                  <Link
                    href={item.href || "#"}
                    className="block px-4 py-4 text-sm font-medium text-gray-700 transition-colors hover:text-primary-600"
                  >
                    {item.label}
                  </Link>
                )}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default MainMenu;

