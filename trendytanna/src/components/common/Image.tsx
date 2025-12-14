import React from "react";
import NextImage, { ImageProps as NextImageProps } from "next/image";
import { cn } from "@/lib/utils";

export interface ImageProps extends Omit<NextImageProps, "src"> {
  src: string | null | undefined;
  alt: string;
  className?: string;
  fallback?: string;
}

const Image: React.FC<ImageProps> = ({
  src,
  alt,
  className,
  fallback = "/placeholder-image.png",
  ...props
}) => {
  const imageSrc = src || fallback;

  return (
    <NextImage
      src={imageSrc}
      alt={alt}
      className={cn("object-cover", className)}
      {...props}
    />
  );
};

export default Image;

