"use client";

import Link from "next/link";
import { Search, ShoppingCart, Heart, Menu, LayoutDashboard, LogOut, ChevronDown, User as UserIcon } from "lucide-react";
import { usePathname } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import { useState, useRef, useEffect } from "react";
import Image from "next/image";

export function Navbar() {
  const pathname = usePathname();
  const { user, logout, isAuthenticated } = useAuth();
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Close dropdown on click outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setDropdownOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  if (pathname?.startsWith("/dashboard/admin") || pathname?.startsWith("/dashboard/seller")) return null;

  // Resolve correct dashboard route based on user role
  const getDashboardRoute = () => {
    if (!user) return "/login";
    const role = user.role.toLowerCase();
    if (role === "master_admin" || role === "admin") return "/dashboard/admin";
    if (role === "seller") return "/dashboard/seller";
    return "/dashboard/customer";
  };

  const getInitials = (name: string) => {
    return name ? name.substring(0, 2).toUpperCase() : "U";
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="w-full px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <div className="flex items-center gap-8">
            <Link href="/" className="flex items-center gap-2">
              <span className="text-2xl font-bold text-primary tracking-tight">99cart</span>
            </Link>
            
            <nav className="hidden lg:flex items-center space-x-6 text-sm font-medium text-muted">
              <Link href="/explore" className="hover:text-foreground transition-colors">Explore</Link>
              <Link href="/stores" className="hover:text-foreground transition-colors font-bold text-primary">Stores</Link>
              <Link href="/explore?sort=categories" className="hover:text-foreground transition-colors">Categories</Link>
              <Link href="/become-seller" className="hover:text-foreground transition-colors">Become seller</Link>
              <Link href="/blog" className="hover:text-foreground transition-colors">Blog</Link>
            </nav>
          </div>

          <div className="flex items-center gap-4">
            <button className="p-2 text-muted hover:text-foreground hover:bg-light-bg rounded-full transition-colors hidden sm:block">
              <Search className="w-5 h-5" />
            </button>
            <Link href="/wishlist" className="p-2 text-muted hover:text-foreground hover:bg-light-bg rounded-full transition-colors hidden sm:block">
              <Heart className="w-5 h-5" />
            </Link>
            <Link href="/cart" className="p-2 text-muted hover:text-foreground hover:bg-light-bg rounded-full transition-colors relative">
              <ShoppingCart className="w-5 h-5" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-error border border-background"></span>
            </Link>

            <div className="flex items-center gap-3 border-l border-border pl-4 ml-2">
              {isAuthenticated && user ? (
                <div className="relative" ref={dropdownRef}>
                  <button 
                    onClick={() => setDropdownOpen(!dropdownOpen)}
                    className="flex items-center gap-2 p-1 rounded-xl hover:bg-light-bg transition-all focus:outline-none"
                  >
                    <div className="w-8 h-8 rounded-full bg-primary/10 text-primary flex items-center justify-center font-bold text-xs uppercase border border-primary/20 shrink-0">
                      {getInitials(user.name || user.email)}
                    </div>
                    <ChevronDown className="w-4 h-4 text-muted shrink-0 hidden sm:block" />
                  </button>

                  {/* Premium Auth Dropdown */}
                  {dropdownOpen && (
                    <div className="absolute right-0 mt-2.5 w-60 rounded-2xl border border-border bg-background p-2 shadow-xl ring-1 ring-black/5 animate-in fade-in slide-in-from-top-2 duration-150">
                      <div className="px-3 py-2.5 border-b border-border mb-1">
                        <p className="text-xs font-bold text-muted uppercase tracking-wider">Signed in as</p>
                        <p className="font-extrabold text-foreground text-sm truncate mt-0.5">{user.name}</p>
                        <p className="text-xs font-medium text-muted truncate mt-0.5">{user.email}</p>
                      </div>
                      
                      <Link 
                        href={getDashboardRoute()}
                        onClick={() => setDropdownOpen(false)}
                        className="flex items-center gap-2.5 px-3 py-2 rounded-xl text-sm font-bold text-muted hover:text-foreground hover:bg-light-bg transition-all"
                      >
                        <LayoutDashboard className="w-4 h-4" />
                        My Dashboard
                      </Link>

                      <button 
                        onClick={() => {
                          setDropdownOpen(false);
                          logout();
                        }}
                        className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-sm font-bold text-error hover:bg-error/5 transition-all mt-1"
                      >
                        <LogOut className="w-4 h-4" />
                        Sign out
                      </button>
                    </div>
                  )}
                </div>
              ) : (
                <div className="hidden md:flex items-center gap-3">
                  <Link href="/login" className="text-sm font-medium text-foreground hover:text-primary transition-colors">Login</Link>
                  <Link href="/register" className="inline-flex items-center justify-center rounded-xl bg-primary px-4 py-2 text-sm font-medium text-white hover:bg-primary/90 shadow-sm transition-colors">
                    Signup
                  </Link>
                </div>
              )}
            </div>

            <button className="p-2 text-muted hover:text-foreground hover:bg-light-bg rounded-full transition-colors lg:hidden">
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
