import React from "react";
import { Star } from "lucide-react";
import { cn } from "@/lib/utils";

export interface RatingProps {
  rating: number;
  maxRating?: number;
  size?: "sm" | "md" | "lg";
  showValue?: boolean;
  readonly?: boolean;
  className?: string;
}

const Rating: React.FC<RatingProps> = ({
  rating,
  maxRating = 5,
  size = "md",
  showValue = false,
  readonly = true,
  className,
}) => {
  const sizes = {
    sm: "h-3 w-3",
    md: "h-4 w-4",
    lg: "h-5 w-5",
  };

  const fullStars = Math.floor(rating);
  const hasHalfStar = rating % 1 >= 0.5;

  return (
    <div className={cn("flex items-center gap-1", className)}>
      <div className="flex items-center">
        {Array.from({ length: maxRating }).map((_, index) => {
          const starValue = index + 1;
          let fillClass = "text-gray-300";

          if (starValue <= fullStars) {
            fillClass = "text-yellow-400 fill-yellow-400";
          } else if (starValue === fullStars + 1 && hasHalfStar) {
            fillClass = "text-yellow-400 fill-yellow-400";
          }

          return (
            <Star
              key={index}
              className={cn(sizes[size], fillClass)}
              fill={starValue <= fullStars || (starValue === fullStars + 1 && hasHalfStar) ? "currentColor" : "none"}
            />
          );
        })}
      </div>
      {showValue && (
        <span className="ml-1 text-sm text-gray-600">
          ({rating.toFixed(1)})
        </span>
      )}
    </div>
  );
};

export default Rating;

