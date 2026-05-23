"use client";

import Image from "next/image";
import Link from "next/link";
import { BadgeCheck, Star, Users, Package, ArrowRight } from "lucide-react";

interface StoreCardProps {
  name: string;
  slug: string;
  logo: string;
  banner: string;
  category: string;
  rating: number;
  followers: number;
  productCount: number;
  verified: boolean;
  description: string;
}

export function StoreCard({ name, slug, logo, banner, category, rating, followers, productCount, verified, description }: StoreCardProps) {
  return (
    <div className="group bg-background border border-border rounded-[32px] overflow-hidden hover:border-primary/30 hover:shadow-2xl hover:shadow-primary/5 transition-all duration-500">
      <div className="relative h-40 w-full overflow-hidden">
        <Image src={banner} alt={name} fill className="object-cover transition-transform duration-700 group-hover:scale-110" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
        <div className="absolute top-4 left-4">
          <span className="px-2.5 py-1 rounded-md bg-white/20 backdrop-blur-md text-[10px] font-black uppercase tracking-widest text-white border border-white/20">
            {category}
          </span>
        </div>
      </div>
      
      <div className="px-6 pb-6 relative">
        <div className="absolute -top-10 left-6 w-20 h-20 rounded-2xl border-4 border-background bg-background overflow-hidden shadow-xl">
          <Image src={logo} alt={name} fill className="object-cover" />
        </div>
        
        <div className="pt-12">
          <div className="flex items-center gap-2 mb-2">
            <h3 className="font-black text-foreground text-lg tracking-tight group-hover:text-primary transition-colors">{name}</h3>
            {verified && <BadgeCheck className="w-5 h-5 text-primary fill-primary/10" />}
          </div>
          
          <p className="text-muted text-xs font-medium line-clamp-2 mb-6 h-8">
            {description}
          </p>
          
          <div className="grid grid-cols-3 gap-4 mb-6 py-4 border-y border-border/50">
            <div className="text-center">
              <p className="text-sm font-black text-foreground flex items-center justify-center gap-1">
                {rating} <Star className="w-3 h-3 fill-primary text-primary" />
              </p>
              <p className="text-[10px] font-bold text-muted uppercase tracking-tighter">Rating</p>
            </div>
            <div className="text-center border-x border-border/50 px-2">
              <p className="text-sm font-black text-foreground">{followers > 1000 ? `${(followers/1000).toFixed(1)}k` : followers}</p>
              <p className="text-[10px] font-bold text-muted uppercase tracking-tighter">Fans</p>
            </div>
            <div className="text-center">
              <p className="text-sm font-black text-foreground">{productCount}</p>
              <p className="text-[10px] font-bold text-muted uppercase tracking-tighter">Items</p>
            </div>
          </div>
          
          <a 
            href={`${process.env.NEXT_PUBLIC_STOREFRONT_URL || "http://localhost:3000"}/store/${slug}`} 
            target="_blank"
            rel="noopener noreferrer"
            className="w-full h-12 rounded-2xl bg-light-bg border border-border flex items-center justify-center gap-2 text-sm font-black text-foreground hover:bg-primary hover:text-white hover:border-primary transition-all group-hover:shadow-lg group-hover:shadow-primary/20"
          >
            Visit Store <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </a>
        </div>
      </div>
    </div>
  );
}
