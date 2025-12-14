"use client";

import React from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";
import * as DropdownMenu from "@radix-ui/react-dropdown-menu";

export interface Currency {
  code: string;
  symbol: string;
  name: string;
}

export interface CurrencySelectorProps {
  currencies?: Currency[];
  currentCurrency?: Currency;
  onCurrencyChange?: (currency: Currency) => void;
  className?: string;
}

const defaultCurrencies: Currency[] = [
  { code: "USD", symbol: "$", name: "US Dollar" },
  { code: "EUR", symbol: "€", name: "Euro" },
  { code: "GBP", symbol: "£", name: "British Pound" },
];

const CurrencySelector: React.FC<CurrencySelectorProps> = ({
  currencies = defaultCurrencies,
  currentCurrency = defaultCurrencies[0],
  onCurrencyChange,
  className,
}) => {
  return (
    <DropdownMenu.Root>
      <DropdownMenu.Trigger asChild>
        <button
          className={cn(
            "flex items-center gap-1 text-sm font-medium uppercase text-gray-700 hover:text-primary-600",
            className
          )}
        >
          Currency
          <ChevronDown className="h-4 w-4" />
        </button>
      </DropdownMenu.Trigger>
      <DropdownMenu.Portal>
        <DropdownMenu.Content
          className="min-w-[150px] rounded-lg border border-gray-200 bg-white p-1 shadow-lg"
          align="end"
        >
          {currencies.map((currency) => (
            <DropdownMenu.Item
              key={currency.code}
              className={cn(
                "flex cursor-pointer items-center gap-2 rounded px-3 py-2 text-sm outline-none hover:bg-gray-100",
                currentCurrency.code === currency.code &&
                  "bg-primary-50 text-primary-600"
              )}
              onSelect={() => onCurrencyChange?.(currency)}
            >
              <span className="font-medium">{currency.symbol}</span>
              <span>{currency.code}</span>
            </DropdownMenu.Item>
          ))}
        </DropdownMenu.Content>
      </DropdownMenu.Portal>
    </DropdownMenu.Root>
  );
};

export default CurrencySelector;

