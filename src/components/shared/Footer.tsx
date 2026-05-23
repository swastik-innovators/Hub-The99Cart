"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export function Footer() {
  const pathname = usePathname();
  // Updated to support new dashboard paths
  if (pathname?.startsWith("/dashboard/admin") || pathname?.startsWith("/dashboard/seller")) return null;

  return (
    <footer className="bg-light-bg border-t border-border pt-16 pb-8">
      <div className="w-full px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8 mb-12">
          <div className="col-span-2 lg:col-span-2">
            <Link href="/" className="inline-block mb-4">
              <span className="text-2xl font-bold text-primary tracking-tight">99cart</span>
            </Link>
            <p className="text-muted text-sm leading-relaxed max-w-sm mb-6">
              The premium marketplace for digital products. Discover high-quality UI kits, templates, source code, and more to accelerate your workflow.
            </p>
          </div>
          
          <div>
            <h3 className="font-bold text-foreground mb-4">Marketplace</h3>
            <ul className="space-y-3 text-sm text-muted">
              <li><Link href="/explore" className="hover:text-primary transition-colors">UI Kits</Link></li>
              <li><Link href="/stores" className="hover:text-primary transition-colors font-bold">Seller Stores</Link></li>
              <li><Link href="/explore" className="hover:text-primary transition-colors">Source Code</Link></li>
              <li><Link href="/explore" className="hover:text-primary transition-colors">AI Prompts</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-bold text-foreground mb-4">Resources</h3>
            <ul className="space-y-3 text-sm text-muted">
              <li><Link href="#" className="hover:text-primary transition-colors">Help Center</Link></li>
              <li><Link href="/blog" className="hover:text-primary transition-colors">Blog</Link></li>
              <li><Link href="/become-seller" className="hover:text-primary transition-colors">Become an Author</Link></li>
              <li><Link href="#" className="hover:text-primary transition-colors">Affiliate Program</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-bold text-foreground mb-4">Company</h3>
            <ul className="space-y-3 text-sm text-muted">
              <li><Link href="/about" className="hover:text-primary transition-colors">About Us</Link></li>
              <li><Link href="#" className="hover:text-primary transition-colors">Careers</Link></li>
              <li><Link href="#" className="hover:text-primary transition-colors">Privacy Policy</Link></li>
              <li><Link href="#" className="hover:text-primary transition-colors">Terms of Service</Link></li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-border pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-muted">
            © {new Date().getFullYear()} 99cart. All rights reserved.
          </p>
          <div className="flex gap-4 items-center">
            <Link href="/login?role=admin" className="text-xs font-bold text-muted hover:text-error transition-colors px-3 py-1.5 rounded-lg border border-border bg-background">
              Master Admin
            </Link>
            <Link href="/login?role=seller" className="text-xs font-bold text-muted hover:text-primary transition-colors px-3 py-1.5 rounded-lg border border-border bg-background">
              Seller Dashboard
            </Link>
            <span className="text-sm text-muted ml-4 border-l border-border pl-4">English (US)</span>
            <span className="text-sm text-muted">USD ($)</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
