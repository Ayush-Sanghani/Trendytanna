"use client";

import React, { useState } from "react";
import { Mail } from "lucide-react";
import { Button, Input } from "@/components/ui";
import { cn } from "@/lib/utils";

export interface NewsletterProps {
  className?: string;
  title?: string;
  description?: string;
  onSubmit?: (email: string) => void;
}

const Newsletter: React.FC<NewsletterProps> = ({
  className,
  title = "Subscribe to our newsletter",
  description = "Get the latest updates on new products and upcoming sales",
  onSubmit,
}) => {
  const [email, setEmail] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      await onSubmit?.(email);
      setEmail("");
    } catch (error) {
      console.error("Newsletter subscription error:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className={cn("w-full", className)}>
      {(title || description) && (
        <div className="mb-4 text-center">
          {title && (
            <h3 className="mb-2 text-xl font-semibold text-gray-900">
              {title}
            </h3>
          )}
          {description && (
            <p className="text-sm text-gray-600">
              {description}
            </p>
          )}
        </div>
      )}
      <form onSubmit={handleSubmit} className="flex gap-2">
        <div className="flex-1">
          <Input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="w-full"
          />
        </div>
        <Button
          type="submit"
          isLoading={isSubmitting}
          className="shrink-0"
        >
          <Mail className="mr-2 h-4 w-4" />
          Subscribe
        </Button>
      </form>
    </div>
  );
};

export default Newsletter;

