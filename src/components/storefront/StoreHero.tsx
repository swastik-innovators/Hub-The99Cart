"use client";

import Image from "next/image";
import { BadgeCheck, Star, Users, Package, Calendar, Share2, Flag, Mail, ExternalLink, Globe } from "lucide-react";
import { format } from "date-fns";

interface StoreHeroProps {
  store: {
    name: string;
    logo: string;
    banner: string;
    verified: boolean;
    category: string;
    description: string;
    rating: number;
    reviewCount: number;
    followers: number;
    productCount: number;
    joinedDate: string;
    status: "OPEN" | "CLOSED";
    socials: { platform: string; url: string }[];
  };
}

export function StoreHero({ store }: StoreHeroProps) {
  return (
    <div className="relative w-full">
      {/* Banner */}
      <div className="relative h-64 md:h-80 w-full overflow-hidden bg-muted">
        <Image 
          src={store.banner} 
          alt={store.name} 
          fill 
          className="object-cover" 
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
        
        {/* Status Badge */}
        <div className={`absolute top-6 right-6 px-3 py-1.5 rounded-full text-xs font-black uppercase tracking-widest flex items-center gap-2 shadow-xl ${
          store.status === "OPEN" ? "bg-success text-white" : "bg-error text-white"
        }`}>
          <div className={`w-2 h-2 rounded-full ${store.status === "OPEN" ? "bg-white animate-pulse" : "bg-white/50"}`}></div>
          Store {store.status}
        </div>
      </div>

      {/* Profile Content */}
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 relative -mt-16 md:-mt-24 z-10 pb-8">
        <div className="bg-background border border-border rounded-3xl p-6 md:p-10 shadow-2xl shadow-black/5">
          <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-8">
            
            {/* Left side: Logo + Name + Description */}
            <div className="flex flex-col md:flex-row items-center md:items-start gap-6 text-center md:text-left">
              <div className="relative w-32 h-32 md:w-40 md:h-40 rounded-3xl border-8 border-background bg-background overflow-hidden shadow-xl shrink-0">
                <Image src={store.logo} alt={store.name} fill className="object-cover" />
              </div>
              
              <div className="space-y-4 pt-4">
                <div className="flex flex-col md:flex-row items-center gap-2 md:gap-3">
                  <h1 className="text-3xl md:text-4xl font-black text-foreground tracking-tight">{store.name}</h1>
                  {store.verified && (
                    <BadgeCheck className="w-8 h-8 text-primary fill-primary/10" />
                  )}
                  <span className="px-3 py-1 rounded-full bg-light-bg border border-border text-[10px] font-black uppercase tracking-widest text-muted">
                    {store.category}
                  </span>
                </div>
                
                <p className="text-muted text-sm md:text-base max-w-2xl font-medium leading-relaxed">
                  {store.description}
                </p>

                <div className="flex flex-wrap items-center justify-center md:justify-start gap-6 pt-2">
                  <div className="flex items-center gap-2">
                    <div className="flex items-center gap-0.5">
                      {Array(5).fill(0).map((_, i) => (
                        <Star key={i} className={`w-4 h-4 ${i < Math.floor(store.rating) ? 'fill-primary text-primary' : 'text-border'}`} />
                      ))}
                    </div>
                    <span className="text-sm font-black text-foreground">{store.rating}</span>
                    <span className="text-xs text-muted font-bold">({store.reviewCount} reviews)</span>
                  </div>
                  
                  <div className="flex items-center gap-2 text-muted">
                    <Users className="w-4 h-4" />
                    <span className="text-sm font-bold"><span className="text-foreground">{store.followers.toLocaleString()}</span> followers</span>
                  </div>
                  
                  <div className="flex items-center gap-2 text-muted">
                    <Package className="w-4 h-4" />
                    <span className="text-sm font-bold"><span className="text-foreground">{store.productCount}</span> products</span>
                  </div>
                  
                  <div className="flex items-center gap-2 text-muted">
                    <Calendar className="w-4 h-4" />
                    <span className="text-sm font-bold uppercase tracking-tighter text-[11px]">Joined {format(new Date(store.joinedDate), "MMM yyyy")}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Right side: Actions */}
            <div className="flex flex-col gap-3 shrink-0 min-w-[240px]">
              <div className="flex gap-2">
                <button className="flex-1 px-6 py-3 rounded-xl bg-primary text-white font-black text-sm shadow-lg shadow-primary/20 hover:scale-[1.02] active:scale-95 transition-all">
                  Follow Store
                </button>
                <button className="px-4 py-3 rounded-xl border border-border hover:bg-light-bg transition-all">
                  <Share2 className="w-5 h-5 text-muted" />
                </button>
              </div>
              <button className="w-full flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-foreground text-background font-black text-sm hover:opacity-90 transition-all">
                <Mail className="w-4 h-4" /> Contact Seller
              </button>
              
              <div className="flex items-center justify-center gap-4 pt-4 border-t border-border mt-2">
                {store.socials.map((social, i) => (
                  <a key={i} href={social.url} target="_blank" rel="noopener noreferrer" className="text-muted hover:text-primary transition-colors">
                    <Globe className="w-5 h-5" />
                  </a>
                ))}
                <button className="flex items-center gap-1.5 text-[10px] font-black uppercase text-error/60 hover:text-error ml-auto">
                  <Flag className="w-3.5 h-3.5" /> Report
                </button>
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}
