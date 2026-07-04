import React, { useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { useCart } from "../context/CartContext";

const TAX_RATE = 0.08;

export default function Cart() {
  const { items, updateQuantity, removeItem, subtotal, lineKey } = useCart();
  const [promo, setPromo] = useState("");

  const tax = subtotal * TAX_RATE;
  const total = subtotal + tax;

  return (
    <div className="bg-background text-on-background font-body-md min-h-screen">
      <Navbar showSearch />
      <main className="pt-20 max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop py-12 md:py-20">
        <nav className="flex items-center gap-2 mb-8 text-on-surface-variant/60 font-label-md">
          <Link className="hover:text-primary" to="/">Home</Link>
          <span className="material-symbols-outlined text-xs">chevron_right</span>
          <span className="text-on-surface">Your Gift Bag</span>
        </nav>
        <h1 className="font-headline-lg text-headline-lg md:text-display-lg text-primary mb-12 border-b border-outline-variant/20 pb-8 italic">
          Your Curated Selection
        </h1>

        {items.length === 0 ? (
          <div className="text-center py-24 space-y-6">
            <span className="material-symbols-outlined text-6xl text-outline-variant">shopping_bag</span>
            <p className="font-body-lg text-on-surface-variant">Your gift bag is empty.</p>
            <Link
              to="/shop/jewelry"
              className="inline-block bg-primary text-white px-8 py-3 rounded-full font-label-md hover:bg-primary/90 transition-all"
            >
              Start Shopping
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            {/* Items */}
            <div className="lg:col-span-8 space-y-10">
              {items.map((item) => {
                const key = lineKey(item);
                return (
                  <div key={key} className="flex flex-col md:flex-row gap-8 pb-10 border-b border-outline-variant/20 group">
                    <div className="w-full md:w-48 h-64 md:h-48 overflow-hidden rounded-xl ambient-card bg-surface-container">
                      <img
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                        src={item.image}
                        alt={item.name}
                      />
                    </div>
                    <div className="flex-1 flex flex-col justify-between">
                      <div className="flex justify-between items-start">
                        <div>
                          <Link
                            to={`/product/${item.slug}`}
                            className="font-headline-md text-headline-md text-on-surface mb-2 hover:text-primary transition-colors block"
                          >
                            {item.name}
                          </Link>
                          {(item.color || item.customName || item.customMessage) && (
                            <p className="text-on-surface-variant font-body-md max-w-md">
                              {[
                                item.color && `Finish: ${item.color}`,
                                item.customName && `For: ${item.customName}`,
                                item.customMessage && `Note: "${item.customMessage}"`,
                              ]
                                .filter(Boolean)
                                .join(" · ")}
                            </p>
                          )}
                        </div>
                        <span className="font-headline-md text-headline-md text-primary whitespace-nowrap ml-4">
                          &#8377;{(item.price * item.quantity).toLocaleString("en-IN")}
                        </span>
                      </div>
                      <div className="flex items-center justify-between mt-6">
                        <div className="flex items-center border border-outline-variant rounded-full px-4 py-1 gap-4">
                          <button
                            type="button"
                            onClick={() => updateQuantity(key, item.quantity - 1)}
                            className="text-on-surface-variant hover:text-primary transition-colors"
                          >
                            <span className="material-symbols-outlined text-base">remove</span>
                          </button>
                          <span className="font-body-md w-4 text-center">{item.quantity}</span>
                          <button
                            type="button"
                            onClick={() => updateQuantity(key, item.quantity + 1)}
                            className="text-on-surface-variant hover:text-primary transition-colors"
                          >
                            <span className="material-symbols-outlined text-base">add</span>
                          </button>
                        </div>
                        <button
                          type="button"
                          onClick={() => removeItem(key)}
                          className="flex items-center gap-2 text-on-surface-variant hover:text-error transition-colors font-label-md"
                        >
                          <span className="material-symbols-outlined text-lg">delete</span>
                          Remove
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}

              {/* Gift Wrapping Upsell */}
              <div className="bg-surface-container-low rounded-2xl p-8 flex flex-col md:flex-row items-center justify-between gap-6 ambient-card">
                <div className="flex items-center gap-6">
                  <div className="bg-primary-container/20 p-4 rounded-full">
                    <span
                      className="material-symbols-outlined text-primary scale-150"
                      style={{ fontVariationSettings: "'FILL' 1" }}
                    >
                      card_giftcard
                    </span>
                  </div>
                  <div>
                    <h4 className="font-headline-md text-headline-md text-on-surface">Add Premium Wrapping?</h4>
                    <p className="text-on-surface-variant font-body-md">
                      Choose from our silk ribbons and textured paper for just &#8377;150.
                    </p>
                  </div>
                </div>
                <button className="px-8 py-3 bg-secondary text-white rounded-full font-label-md hover:bg-secondary/90 transition-all shadow-md">
                  Add to Bag
                </button>
              </div>
            </div>

            {/* Summary */}
            <div className="lg:col-span-4">
              <div className="bg-surface-container sticky top-28 p-8 rounded-2xl ambient-card border border-outline-variant/10">
                <h2 className="font-headline-md text-headline-md text-on-surface mb-8 border-b border-outline-variant/30 pb-4">
                  Order Summary
                </h2>
                <div className="space-y-4 mb-8">
                  <div className="flex justify-between font-body-md text-on-surface-variant">
                    <span>Subtotal ({items.reduce((n, i) => n + i.quantity, 0)} items)</span>
                    <span className="text-on-surface font-semibold">
                      &#8377;{subtotal.toLocaleString("en-IN")}
                    </span>
                  </div>
                  <div className="flex justify-between font-body-md text-on-surface-variant">
                    <span>Shipping</span>
                    <span className="text-on-surface font-semibold">Calculated at checkout</span>
                  </div>
                  <div className="flex justify-between font-body-md text-on-surface-variant">
                    <span>Estimated Tax</span>
                    <span className="text-on-surface font-semibold">
                      &#8377;{tax.toLocaleString("en-IN", { maximumFractionDigits: 0 })}
                    </span>
                  </div>
                </div>

                <div className="mb-8">
                  <label className="block font-label-md text-on-surface mb-2 uppercase tracking-wide">
                    Promotional Code
                  </label>
                  <div className="flex gap-2">
                    <input
                      className="flex-1 bg-surface-container-lowest border border-outline-variant/40 rounded-lg px-4 py-2 font-body-md focus:ring-1 focus:ring-primary outline-none"
                      placeholder="Enter code"
                      type="text"
                      value={promo}
                      onChange={(e) => setPromo(e.target.value)}
                    />
                    <button className="px-6 py-2 border border-primary text-primary font-label-md rounded-lg hover:bg-primary hover:text-white transition-all">
                      Apply
                    </button>
                  </div>
                </div>

                <div className="border-t border-outline-variant/30 pt-6 mb-8">
                  <div className="flex justify-between items-baseline">
                    <span className="font-headline-md text-headline-md text-on-surface">Total</span>
                    <span className="font-display-lg text-primary text-4xl">
                      &#8377;{total.toLocaleString("en-IN", { maximumFractionDigits: 0 })}
                    </span>
                  </div>
                </div>

                <Link
                  to="/checkout"
                  className="block w-full text-center py-5 bg-primary text-white rounded-xl font-headline-md text-headline-md hover:opacity-90 transition-all shadow-lg active:scale-[0.98]"
                >
                  Proceed to Checkout
                </Link>

                <div className="mt-8 flex flex-col items-center gap-4 text-on-surface-variant/60 font-label-md uppercase tracking-tighter">
                  <div className="flex gap-4">
                    <span className="material-symbols-outlined">verified_user</span>
                    <span className="material-symbols-outlined">local_shipping</span>
                    <span className="material-symbols-outlined">eco</span>
                  </div>
                  <p>Artfully Curated &bull; Thoughtfully Wrapped</p>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>
      <Footer />
    </div>
  );
}
