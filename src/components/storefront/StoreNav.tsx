"use client";

import { cn } from "@/lib/utils";
import { Search } from "lucide-react";
import { useState } from "react";

const TABS = [
  "Home", "All Products", "Categories", "New Arrivals", "Best Sellers", "Deals", "Reviews", "About Store"
];

export function StoreNav() {
  const [activeTab, setActiveTab] = useState("Home");
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  return (
    <div className="sticky top-0 z-40 bg-background/80 backdrop-blur-md border-b border-border shadow-sm">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          
          {/* Scrollable Tabs */}
          <nav className="flex items-center gap-2 overflow-x-auto scrollbar-hide -mb-px">
            {TABS.map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={cn(
                  "px-4 py-2 text-sm font-bold whitespace-nowrap rounded-lg transition-all",
                  activeTab === tab 
                    ? "text-primary bg-primary/10" 
                    : "text-muted hover:text-foreground hover:bg-light-bg"
                )}
              >
                {tab}
              </button>
            ))}
          </nav>

          {/* Search trigger */}
          <div className="flex items-center gap-4 ml-4">
            <div className={cn(
              "relative transition-all duration-300 overflow-hidden",
              isSearchOpen ? "w-64" : "w-10"
            )}>
              <Search 
                className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted cursor-pointer"
                onClick={() => setIsSearchOpen(!isSearchOpen)}
              />
              <input 
                type="text" 
                placeholder="Search in this store..."
                className={cn(
                  "w-full pl-10 pr-4 py-2 rounded-xl border border-border bg-light-bg text-sm focus:outline-none focus:border-primary transition-all",
                  isSearchOpen ? "opacity-100" : "opacity-0"
                )}
              />
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
