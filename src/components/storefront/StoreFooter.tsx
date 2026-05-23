"use client";

import Link from "next/link";
import { ArrowRight, Globe, Share2, ShieldCheck, HelpCircle } from "lucide-react";

export function StoreFooter({ storeName }: { storeName: string }) {
  return (
    <footer className="bg-light-bg/50 border-t border-border mt-20">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          
          <div className="space-y-6">
            <h3 className="text-xl font-black text-foreground tracking-tight">{storeName}</h3>
            <p className="text-sm text-muted font-medium leading-relaxed">
              Discover premium digital assets, templates, and UI kits crafted with precision for modern creators.
            </p>
            <div className="flex items-center gap-4">
              <Share2 className="w-5 h-5 text-muted hover:text-primary cursor-pointer transition-colors" />
              <Globe className="w-5 h-5 text-muted hover:text-primary cursor-pointer transition-colors" />
              <Globe className="w-5 h-5 text-muted hover:text-primary cursor-pointer transition-colors" />
            </div>
          </div>

          <div>
            <h4 className="text-xs font-black text-muted uppercase tracking-widest mb-6">Store Policies</h4>
            <ul className="space-y-4 text-sm font-bold text-muted">
              <li className="hover:text-primary cursor-pointer transition-colors">Shipping Policy</li>
              <li className="hover:text-primary cursor-pointer transition-colors">Return & Refund</li>
              <li className="hover:text-primary cursor-pointer transition-colors">License Agreement</li>
              <li className="hover:text-primary cursor-pointer transition-colors">Terms of Service</li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-black text-muted uppercase tracking-widest mb-6">Support</h4>
            <ul className="space-y-4 text-sm font-bold text-muted">
              <li className="flex items-center gap-2 hover:text-primary cursor-pointer transition-colors"><HelpCircle className="w-4 h-4" /> FAQ</li>
              <li className="flex items-center gap-2 hover:text-primary cursor-pointer transition-colors"><Globe className="w-4 h-4" /> Contact Seller</li>
              <li className="flex items-center gap-2 hover:text-primary cursor-pointer transition-colors"><ShieldCheck className="w-4 h-4" /> Buyer Protection</li>
            </ul>
          </div>

          <div className="bg-background rounded-3xl p-6 border border-border flex flex-col items-center text-center justify-center space-y-4 shadow-xl shadow-black/5">
            <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center text-primary">
              <ArrowRight className="w-6 h-6" />
            </div>
            <p className="text-xs font-black uppercase text-muted tracking-widest">Powered by 99cart</p>
            <Link href="/stores" className="w-full py-3 bg-primary text-white rounded-xl font-black text-xs shadow-lg shadow-primary/20 hover:scale-[1.02] active:scale-95 transition-all">
              Explore Seller Stores
            </Link>
          </div>

        </div>

        <div className="mt-16 pt-8 border-t border-border/50 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-[10px] font-black text-muted uppercase tracking-widest">
            © 2026 {storeName}. All rights reserved.
          </p>
          <div className="flex gap-6 text-[10px] font-black text-muted uppercase tracking-widest">
            <span className="hover:text-foreground cursor-pointer transition-colors">Privacy</span>
            <span className="hover:text-foreground cursor-pointer transition-colors">Cookies</span>
            <span className="hover:text-foreground cursor-pointer transition-colors">Legal</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
