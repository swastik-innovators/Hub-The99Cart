import Image from "next/image";
import Link from "next/link";
import { Star, Download, Heart, Eye } from "lucide-react";

interface ProductCardProps {
  id: string;
  title: string;
  author: string;
  price: number;
  rating: number;
  sales: number;
  category: string;
  imageUrl: string;
}

export function ProductCard({ id, title, author, price, rating, sales, category, imageUrl }: ProductCardProps) {
  return (
    <div className="group flex flex-col bg-background rounded-2xl border border-border overflow-hidden hover:border-primary/30 transition-all duration-300">
      <div className="relative aspect-[4/3] bg-light-bg overflow-hidden">
        <Link href={`/product/${id}`} className="absolute inset-0 z-10" aria-label={`View ${title}`}></Link>
        {imageUrl ? (
          <Image 
            src={imageUrl} 
            alt={title} 
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="object-cover transition-transform duration-500 group-hover:scale-105" 
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-muted font-medium bg-muted/10">{category}</div>
        )}
        
        {/* Top Badges */}
        <div className="absolute top-4 left-4 z-20 bg-background/90 backdrop-blur-sm px-2.5 py-1 rounded-md text-xs font-semibold text-secondary shadow-sm">
          {category}
        </div>
        
        <button className="absolute top-4 right-4 z-20 w-8 h-8 rounded-full bg-background/90 backdrop-blur-sm flex items-center justify-center text-muted hover:text-error hover:bg-white shadow-sm transition-colors">
          <Heart className="w-4 h-4" />
        </button>

        {/* Hover Actions */}
        <div className="absolute bottom-4 left-0 w-full px-4 z-20 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300 flex justify-center">
          <button className="flex items-center gap-2 bg-background/95 backdrop-blur-sm px-4 py-2 rounded-xl text-sm font-medium shadow-sm hover:text-primary transition-colors">
            <Eye className="w-4 h-4" /> Quick preview
          </button>
        </div>
      </div>
      
      <div className="p-5 flex flex-col flex-1">
        <div className="flex items-start justify-between mb-2">
          <Link href={`/product/${id}`} className="font-bold text-foreground text-lg leading-tight hover:text-primary transition-colors line-clamp-2">
            {title}
          </Link>
        </div>
        
        <div className="flex items-center gap-2 mb-4">
          <div className="w-5 h-5 rounded-full bg-muted/20 overflow-hidden relative">
            <Image 
              src={`https://i.pravatar.cc/150?u=${author}`} 
              alt={author} 
              fill
              className="object-cover" 
            />
          </div>
          <span className="text-sm text-muted">{author}</span>
        </div>
        
        <div className="mt-auto">
          <div className="flex items-center justify-between mb-4 text-sm text-muted">
            <div className="flex items-center gap-1.5">
              <Star className="w-4 h-4 fill-primary text-primary" />
              <span className="font-medium text-foreground">{rating.toFixed(1)}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Download className="w-3.5 h-3.5" />
              <span>{sales > 1000 ? `${(sales/1000).toFixed(1)}k` : sales}</span>
            </div>
          </div>
          
          <div className="flex items-center justify-between pt-4 border-t border-border">
            <span className="text-xl font-bold text-foreground">${price.toFixed(2)}</span>
            <Link href={`/cart`} className="text-sm font-medium text-primary hover:underline px-3 py-1.5 bg-primary/10 rounded-lg">
              Add to cart
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
