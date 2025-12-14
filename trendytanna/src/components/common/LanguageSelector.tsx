"use client";

import React from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";
import * as DropdownMenu from "@radix-ui/react-dropdown-menu";

export interface Language {
  code: string;
  name: string;
  flag?: string;
}

export interface LanguageSelectorProps {
  languages?: Language[];
  currentLanguage?: Language;
  onLanguageChange?: (language: Language) => void;
  className?: string;
}

const defaultLanguages: Language[] = [
  { code: "en", name: "English" },
  { code: "it", name: "Italiano" },
  { code: "es", name: "Español" },
  { code: "fr", name: "Français" },
];

const LanguageSelector: React.FC<LanguageSelectorProps> = ({
  languages = defaultLanguages,
  currentLanguage = defaultLanguages[0],
  onLanguageChange,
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
          Language
          <ChevronDown className="h-4 w-4" />
        </button>
      </DropdownMenu.Trigger>
      <DropdownMenu.Portal>
        <DropdownMenu.Content
          className="min-w-[150px] rounded-lg border border-gray-200 bg-white p-1 shadow-lg"
          align="end"
        >
          {languages.map((language) => (
            <DropdownMenu.Item
              key={language.code}
              className={cn(
                "flex cursor-pointer items-center gap-2 rounded px-3 py-2 text-sm outline-none hover:bg-gray-100",
                currentLanguage.code === language.code &&
                  "bg-primary-50 text-primary-600"
              )}
              onSelect={() => onLanguageChange?.(language)}
            >
              {language.flag && <span>{language.flag}</span>}
              <span>{language.name}</span>
            </DropdownMenu.Item>
          ))}
        </DropdownMenu.Content>
      </DropdownMenu.Portal>
    </DropdownMenu.Root>
  );
};

export default LanguageSelector;

