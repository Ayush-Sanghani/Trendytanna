import React from "react";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui";

export interface DiscountBadgeProps {
  discount: number;
  className?: string;
  size?: "sm" | "md" | "lg";
}

const DiscountBadge: React.FC<DiscountBadgeProps> = ({
  discount,
  className,
  size = "md",
}) => {
  return (
    <Badge
      variant="danger"
      size={size}
      className={cn("font-semibold", className)}
    >
      -{discount}%
    </Badge>
  );
};

export default DiscountBadge;

