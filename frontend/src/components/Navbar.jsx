import React from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";

const CATEGORY_LINKS = [
  { label: "Jewelry", slug: "jewelry" },
  { label: "Bouquets", slug: "bouquets" },
  { label: "Photo Hampers", slug: "photo-hampers" },
  { label: "Valentine Boxes", slug: "valentine-boxes" },
];

export default function Navbar({ showSearch = false }) {
  const { user } = useAuth();
  const { count } = useCart();

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/90 backdrop-blur-md border-b border-outline-variant/30 shadow-sm glass-header">
      <div className="flex flex-col md:flex-row justify-between items-center w-full px-margin-mobile md:px-margin-desktop py-4 max-w-container-max mx-auto">
        <div className="flex items-center gap-8 w-full md:w-auto justify-between md:justify-start">
          <Link className="font-headline-lg text-headline-lg font-bold text-primary tracking-tight" to="/">
            Wrap an Wise
          </Link>
          <div className="hidden md:flex items-center gap-6 font-body-md text-body-md">
            {CATEGORY_LINKS.map((cat) => (
              <Link
                key={cat.slug}
                to={`/shop/${cat.slug}`}
                className="text-on-surface-variant hover:text-primary transition-colors"
              >
                {cat.label}
              </Link>
            ))}
          </div>
        </div>
        <div className="flex items-center gap-6 mt-4 md:mt-0">
          {showSearch && (
            <div className="relative hidden sm:block">
              <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant text-sm">
                search
              </span>
              <input
                className="pl-10 pr-4 py-2 bg-surface-container-low border-none rounded-full text-body-md focus:ring-1 focus:ring-primary w-64"
                placeholder="Search curated gifts..."
                type="text"
              />
            </div>
          )}
          <div className="flex items-center gap-4">
            <Link
              className="text-on-surface-variant hover:text-primary transition-colors"
              to={user ? "/dashboard" : "/login"}
              aria-label="Account"
            >
              <span className="material-symbols-outlined">person</span>
            </Link>
            <Link className="text-primary hover:scale-110 transition-transform relative" to="/cart" aria-label="Gift Bag">
              <span className="material-symbols-outlined">shopping_bag</span>
              {count > 0 && (
                <span className="absolute -top-1 -right-1 bg-primary text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center">
                  {count}
                </span>
              )}
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}
