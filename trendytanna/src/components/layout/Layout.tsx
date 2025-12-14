"use client";

import React from "react";
import  Header  from "./Header";
import  Footer  from "./Footer";
import  SideCart  from "./SideCart";

interface LayoutProps {
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">{children}</main>
      <Footer />
      <SideCart />
    </div>
  );
};

export default Layout;

