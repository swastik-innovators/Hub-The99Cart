"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";

const CATEGORIES = [
  "All Products",
  "UI Kits",
  "Templates",
  "Source code",
  "AI prompts",
  "Icons",
  "Fonts",
  "Courses",
  "Ebooks",
  "Figma files",
  "Videos"
];

export function CategoryPills() {
  const [activeCategory, setActiveCategory] = useState("All Products");

  return (
    <div className="w-full overflow-x-auto pb-4 scrollbar-hide">
      <div className="flex items-center gap-2 min-w-max">
        {CATEGORIES.map((category) => (
          <button
            key={category}
            onClick={() => setActiveCategory(category)}
            className={cn(
              "px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-200 border",
              activeCategory === category
                ? "bg-secondary border-secondary text-white shadow-sm"
                : "bg-background border-border text-foreground hover:border-primary hover:text-primary"
            )}
          >
            {category}
          </button>
        ))}
      </div>
    </div>
  );
}
