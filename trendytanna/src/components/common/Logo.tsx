import React from "react";
import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";

export interface LogoProps {
  className?: string;
  width?: number;
  height?: number;
}

const Logo: React.FC<LogoProps> = ({
  className,
  width = 150,
  height = 50,
}) => {
  return (
    <Link href="/" className={cn("inline-block", className)}>
      <div className="relative">
        <Image
          src="/logo.png"
          alt="Site Logo"
          width={width}
          height={height}
          className="h-auto w-auto"
          priority
        />
      </div>
    </Link>
  );
};

export default Logo;

