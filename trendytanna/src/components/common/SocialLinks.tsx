import React from "react";
import Link from "next/link";
import { Facebook, Twitter, Instagram, Linkedin } from "lucide-react";
import { cn } from "@/lib/utils";

export interface SocialLinksProps {
  className?: string;
  showLabel?: boolean;
  size?: "sm" | "md" | "lg";
}

const socialLinks = [
  {
    name: "Facebook",
    href: "#",
    icon: Facebook,
    className: "hover:text-blue-600",
  },
  {
    name: "Twitter",
    href: "#",
    icon: Twitter,
    className: "hover:text-blue-400",
  },
  {
    name: "Instagram",
    href: "#",
    icon: Instagram,
    className: "hover:text-pink-600",
  },
  {
    name: "LinkedIn",
    href: "#",
    icon: Linkedin,
    className: "hover:text-blue-700",
  },
];

const SocialLinks: React.FC<SocialLinksProps> = ({
  className,
  showLabel = false,
  size = "md",
}) => {
  const iconSizes = {
    sm: "h-4 w-4",
    md: "h-5 w-5",
    lg: "h-6 w-6",
  };

  return (
    <div className={cn("flex items-center gap-2", className)}>
      {showLabel && (
        <span className="text-sm font-medium uppercase text-gray-600">
          Follow us on:
        </span>
      )}
      <ul className="flex list-none items-center gap-2">
        {socialLinks.map((social) => {
          const Icon = social.icon;
          return (
            <li key={social.name}>
              <Link
                href={social.href}
                className={cn(
                  "flex items-center justify-center rounded-full p-2 text-gray-600 transition-colors hover:bg-gray-100",
                  social.className,
                  iconSizes[size]
                )}
                aria-label={social.name}
              >
                <Icon className={iconSizes[size]} />
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
};

export default SocialLinks;

