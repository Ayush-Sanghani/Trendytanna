import React from "react";
import { cn } from "@/lib/utils";
import { formatPrice } from "@/lib/utils";

export interface PriceProps {
  amount: number;
  currency?: string;
  originalAmount?: number;
  size?: "sm" | "md" | "lg";
  className?: string;
  showOriginal?: boolean;
}

const Price: React.FC<PriceProps> = ({
  amount,
  currency = "USD",
  originalAmount,
  size = "md",
  className,
  showOriginal = true,
}) => {
  const sizes = {
    sm: "text-sm",
    md: "text-base",
    lg: "text-lg",
  };

  const hasDiscount = originalAmount && originalAmount > amount;

  return (
    <div className={cn("flex items-center gap-2", className)}>
      <span
        className={cn(
          "font-semibold text-gray-900",
          sizes[size]
        )}
      >
        {formatPrice(amount)}
      </span>
      {hasDiscount && showOriginal && (
        <span
          className={cn(
            "text-gray-500 line-through",
            sizes[size === "lg" ? "md" : "sm"]
          )}
        >
          {formatPrice(originalAmount)}
        </span>
      )}
    </div>
  );
};

export default Price;

