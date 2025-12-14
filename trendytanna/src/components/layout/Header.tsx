"use client";

import React, { useState } from "react";
import  HeaderTop  from "./HeaderTop";
import  HeaderBottom  from "./HeaderBottom";
import  MainMenu  from "./MainMenu";
import  MobileMenu  from "./MobileMenu";
import  CategorySidebar  from "./CategorySidebar";
import { Menu } from "lucide-react";

const Header: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [categorySidebarOpen, setCategorySidebarOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white">
      <HeaderBottom />
      <MainMenu items={[]} />
      
      {/* Mobile Menu Toggle Button */}
      <div className="lg:hidden">
        <button
          onClick={() => setMobileMenuOpen(true)}
          className="fixed bottom-4 right-4 z-40 rounded-full bg-primary-600 p-4 text-white shadow-lg"
        >
          <Menu className="h-6 w-6" />
        </button>
      </div>

      {/* Mobile Menu */}
      <MobileMenu
        isOpen={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
      />

      {/* Category Sidebar */}
      <CategorySidebar
        isOpen={categorySidebarOpen}
        onClose={() => setCategorySidebarOpen(false)}
      />
    </header>
  );
};

export default Header;

