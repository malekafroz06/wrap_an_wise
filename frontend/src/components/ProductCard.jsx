import React from "react";
import { Link } from "react-router-dom";

export default function ProductCard({ product }) {
  return (
    <Link
      to={`/product/${product.slug}`}
      className="product-card group relative flex flex-col bg-surface-container-lowest rounded-xl overflow-hidden editorial-shadow transition-all duration-500"
    >
      <div className="relative aspect-[4/5] overflow-hidden bg-surface-container-low">
        <img
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          src={product.images?.[0]}
          alt={product.name}
        />
        <div className="absolute inset-x-0 bottom-0 p-4 opacity-0 group-hover:opacity-100 transition-all duration-500 translate-y-4 group-hover:translate-y-0">
          <span className="block w-full text-center py-3 bg-white/80 backdrop-blur-md text-on-surface font-label-md text-label-md rounded-lg uppercase tracking-widest">
            Quick View
          </span>
        </div>
        <span className="absolute top-4 right-4 p-2 bg-white/90 rounded-full material-symbols-outlined text-primary shadow-sm hover:scale-110 transition-transform">
          favorite
        </span>
        {product.featured && (
          <div className="absolute top-4 left-4 px-3 py-1 bg-primary text-white font-label-md text-[10px] uppercase tracking-tighter rounded">
            Bestseller
          </div>
        )}
      </div>
      <div className="p-6 text-center space-y-2">
        <h4 className="font-headline-md text-headline-md group-hover:text-primary transition-colors">
          {product.name}
        </h4>
        <p className="font-body-md text-body-md text-on-surface-variant line-clamp-1">
          {product.shortDescription}
        </p>
        <div className="font-headline-md text-primary">
          &#8377;{product.price.toLocaleString("en-IN")}
        </div>
      </div>
    </Link>
  );
}
