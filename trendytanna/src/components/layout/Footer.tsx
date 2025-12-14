"use client";

import React from "react";
import Link from "next/link";
import { Logo, SocialLinks, Newsletter } from "@/components/common";
import {
  Facebook,
  Twitter,
  Instagram,
  Linkedin,
  Mail,
  Phone,
  MapPin,
} from "lucide-react";

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  const footerLinks = {
    company: [
      { label: "About Us", href: "/about" },
      { label: "Contact Us", href: "/contact" },
      { label: "Careers", href: "/careers" },
      { label: "Blog", href: "/blog" },
    ],
    customer: [
      { label: "My Account", href: "/account" },
      { label: "Order Tracking", href: "/track-order" },
      { label: "Wishlist", href: "/account/wishlist" },
      { label: "FAQ", href: "/faq" },
    ],
    policies: [
      { label: "Terms & Conditions", href: "/terms" },
      { label: "Privacy Policy", href: "/privacy" },
      { label: "Return Policy", href: "/return-policy" },
      { label: "Shipping Policy", href: "/shipping-policy" },
    ],
  };

  return (
    <footer className="bg-gray-900 text-gray-300 ">
      {/* Main Footer */}
      <div className="border-b border-gray-800">
        <div className="container mx-auto px-4 py-12">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
            {/* Company Info */}
            <div>
              <Logo className="mb-4" />
              <p className="mb-4 text-sm text-gray-400">
                Your trusted e-commerce platform for quality products and
                exceptional service.
              </p>
              <SocialLinks size="sm" />
            </div>

            {/* Company Links */}
            <div>
              <h3 className="mb-4 text-lg font-semibold text-white">Company</h3>
              <ul className="space-y-2">
                {footerLinks.company.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-gray-400 transition-colors hover:text-white"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Customer Service */}
            <div>
              <h3 className="mb-4 text-lg font-semibold text-white">
                Customer Service
              </h3>
              <ul className="space-y-2">
                {footerLinks.customer.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-gray-400 transition-colors hover:text-white"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact & Newsletter */}
            <div>
              <h3 className="mb-4 text-lg font-semibold text-white">
                Contact Us
              </h3>
              <ul className="mb-6 space-y-3 text-sm">
                <li className="flex items-center gap-2">
                  <MapPin className="h-4 w-4" />
                  <span className="text-gray-400">
                    123 Street, City, Country
                  </span>
                </li>
                <li className="flex items-center gap-2">
                  <Phone className="h-4 w-4" />
                  <span className="text-gray-400">+1 234 567 890</span>
                </li>
                <li className="flex items-center gap-2">
                  <Mail className="h-4 w-4" />
                  <span className="text-gray-400">info@example.com</span>
                </li>
              </ul>
              <div>
                <h4 className="mb-2 text-sm font-semibold text-white">
                  Newsletter
                </h4>
                <Newsletter
                  title=""
                  description=""
                  className="text-sm"
                  onSubmit={(email) => {
                    console.log("Newsletter subscription:", email);
                  }}
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Footer */}
      <div className="container mx-auto px-4 py-6">
        <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
          <p className="text-sm text-gray-400">
            © {currentYear} Your Company. All rights reserved.
          </p>
          <div className="flex gap-6 text-sm">
            {footerLinks.policies.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-gray-400 transition-colors hover:text-white"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

