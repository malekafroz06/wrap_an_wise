import React from "react";
import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="w-full rounded-t-xl mt-section-gap bg-surface-container-low border-t border-outline-variant/20">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-gutter px-margin-mobile md:px-margin-desktop py-section-gap max-w-container-max mx-auto">
        <div className="space-y-6">
          <h2 className="font-headline-md text-headline-md font-semibold text-primary">Wrap an Wise</h2>
          <p className="text-on-surface-variant font-body-md">
            Artfully curated, thoughtfully wrapped. Every gift tells a story of connection and care.
          </p>
          <div className="flex gap-4 text-primary">
            <a className="hover:scale-110 transition-transform" href="#" aria-label="Website">
              <span className="material-symbols-outlined">public</span>
            </a>
            <a className="hover:scale-110 transition-transform" href="#" aria-label="Email">
              <span className="material-symbols-outlined">mail</span>
            </a>
            <a className="hover:scale-110 transition-transform" href="#" aria-label="Instagram">
              <span className="material-symbols-outlined">camera</span>
            </a>
          </div>
        </div>
        <div className="space-y-4">
          <h4 className="font-label-md text-primary uppercase tracking-widest">Shop</h4>
          <ul className="space-y-2 text-on-surface-variant">
            <li><Link className="hover:text-primary transition-all underline-offset-4 hover:underline" to="/shop/jewelry">Jewelry</Link></li>
            <li><Link className="hover:text-primary transition-all underline-offset-4 hover:underline" to="/shop/bouquets">Bouquets</Link></li>
            <li><Link className="hover:text-primary transition-all underline-offset-4 hover:underline" to="/shop/photo-hampers">Photo Hampers</Link></li>
            <li><Link className="hover:text-primary transition-all underline-offset-4 hover:underline" to="/shop/valentine-boxes">Valentine Boxes</Link></li>
          </ul>
        </div>
        <div className="space-y-4">
          <h4 className="font-label-md text-primary uppercase tracking-widest">Concierge</h4>
          <ul className="space-y-2 text-on-surface-variant">
            <li><a className="hover:text-primary transition-all underline-offset-4 hover:underline" href="#">Gift Concierge</a></li>
            <li><a className="hover:text-primary transition-all underline-offset-4 hover:underline" href="#">Shipping &amp; Returns</a></li>
            <li><a className="hover:text-primary transition-all underline-offset-4 hover:underline" href="#">Corporate Gifting</a></li>
          </ul>
        </div>
        <div className="space-y-4">
          <h4 className="font-label-md text-primary uppercase tracking-widest">Newsletter</h4>
          <p className="text-sm text-on-surface-variant">Join our circle for bespoke gifting inspiration.</p>
          <form className="flex border-b border-outline">
            <input
              className="bg-transparent border-0 focus:ring-0 text-sm flex-1 py-2"
              placeholder="Email Address"
              type="email"
            />
            <button className="text-primary px-2" type="submit" aria-label="Subscribe">
              <span className="material-symbols-outlined">arrow_forward</span>
            </button>
          </form>
        </div>
      </div>
      <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop py-8 border-t border-outline-variant/10 text-center">
        <p className="text-on-surface-variant text-sm opacity-60">
          &copy; 2026 Wrap an Wise. Artfully curated, thoughtfully wrapped. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
