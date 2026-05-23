"use client";

import { ProductCard } from "@/components/shared/ProductCard";
import { Filter, SlidersHorizontal, ChevronDown, Check, X, Loader2 } from "lucide-react";
import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";

const CATEGORIES = ["UI Kits", "Templates", "Icons", "Source Code", "Graphics"];

export function StoreProductGrid({ products }: { products: any[] }) {
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [selectedCats, setSelectedCats] = useState<string[]>([]);
  const [sortBy, setSortBy] = useState("Newest");

  const filtered = useMemo(() => {
    let res = [...products];
    if (selectedCats.length > 0) res = res.filter(p => selectedCats.includes(p.category));
    
    if (sortBy === "Price Low → High") res.sort((a, b) => a.price - b.price);
    else if (sortBy === "Price High → Low") res.sort((a, b) => b.price - a.price);
    else if (sortBy === "Highest Rated") res.sort((a, b) => b.rating - a.rating);
    
    return res;
  }, [products, selectedCats, sortBy]);

  return (
    <div className="space-y-8">
      {/* Grid Controls */}
      <div className="flex items-center justify-between gap-4">
        <h2 className="text-2xl font-black text-foreground tracking-tight">
          All Products <span className="text-muted text-sm font-bold ml-2">({filtered.length})</span>
        </h2>
        
        <div className="flex items-center gap-3">
          <div className="hidden md:flex items-center gap-2">
            <span className="text-xs font-black text-muted uppercase tracking-widest">Sort:</span>
            <select 
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="bg-background border border-border rounded-lg px-3 py-1.5 text-xs font-bold focus:outline-none focus:border-primary cursor-pointer"
            >
              <option>Newest</option>
              <option>Price Low → High</option>
              <option>Price High → Low</option>
              <option>Highest Rated</option>
              <option>Most Popular</option>
            </select>
          </div>
          
          <button 
            onClick={() => setIsFilterOpen(!isFilterOpen)}
            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-light-bg border border-border text-xs font-bold hover:bg-border transition-all"
          >
            <SlidersHorizontal className="w-3.5 h-3.5" /> Filters
          </button>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        {/* Sidebar Filters */}
        <AnimatePresence>
          {isFilterOpen && (
            <motion.aside 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="w-full lg:w-64 shrink-0 space-y-8"
            >
              <div>
                <h4 className="text-xs font-black text-muted uppercase tracking-widest mb-4">Categories</h4>
                <div className="space-y-2">
                  {CATEGORIES.map(cat => (
                    <label key={cat} className="flex items-center justify-between p-2 rounded-lg hover:bg-light-bg cursor-pointer transition-colors group">
                      <div className="flex items-center gap-3">
                        <div 
                          onClick={() => setSelectedCats(prev => prev.includes(cat) ? prev.filter(c => c !== cat) : [...prev, cat])}
                          className={`w-4 h-4 rounded border flex items-center justify-center transition-all ${selectedCats.includes(cat) ? 'bg-primary border-primary' : 'border-border group-hover:border-primary'}`}
                        >
                          {selectedCats.includes(cat) && <Check className="w-2.5 h-2.5 text-white" />}
                        </div>
                        <span className={`text-sm font-bold ${selectedCats.includes(cat) ? 'text-primary' : 'text-muted'}`}>{cat}</span>
                      </div>
                    </label>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="text-xs font-black text-muted uppercase tracking-widest mb-4">Price Range</h4>
                <div className="px-2">
                  <input type="range" className="w-full accent-primary h-1.5 bg-border rounded-lg" />
                  <div className="flex justify-between mt-2 text-[10px] font-black text-muted">
                    <span>$0</span>
                    <span>$1,000+</span>
                  </div>
                </div>
              </div>

              <button 
                onClick={() => setSelectedCats([])}
                className="w-full py-2.5 rounded-xl border border-dashed border-border text-[10px] font-black uppercase text-muted hover:text-primary hover:border-primary transition-all"
              >
                Clear all filters
              </button>
            </motion.aside>
          )}
        </AnimatePresence>

        {/* Grid */}
        <div className="flex-1">
          {filtered.length > 0 ? (
            <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-6">
              {filtered.map(product => (
                <ProductCard key={product.id} {...product} />
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center py-24 bg-light-bg/50 rounded-3xl border border-dashed border-border">
              <X className="w-12 h-12 text-muted mb-4" />
              <h3 className="text-xl font-bold text-foreground">No products found</h3>
              <p className="text-muted text-sm mt-1">Try adjusting your filters or search terms.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
