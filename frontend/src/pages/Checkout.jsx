import React, { useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";

const TAX_RATE = 0.08;
const FREE_SHIPPING_THRESHOLD = 150;
const SHIPPING_FEE = 15;

const STEPS = ["Shipping", "Delivery", "Payment"];

function buildDeliveryDates() {
  const dates = [];
  for (let i = 2; i <= 5; i += 1) {
    const d = new Date();
    d.setDate(d.getDate() + i);
    dates.push({
      key: d.toISOString(),
      weekday: d.toLocaleDateString("en-US", { weekday: "short" }),
      day: d.getDate(),
      month: d.toLocaleDateString("en-US", { month: "short" }),
    });
  }
  return dates;
}

export default function Checkout() {
  const { items, subtotal, clearCart } = useCart();
  const navigate = useNavigate();
  const deliveryDates = useMemo(buildDeliveryDates, []);
  const [selectedDate, setSelectedDate] = useState(deliveryDates[0]?.key);
  const [paymentMethod, setPaymentMethod] = useState("card");
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [shipping, setShipping] = useState({
    firstName: "",
    lastName: "",
    address: "",
    city: "",
    postcode: "",
    phone: "",
  });

  const shippingFee = subtotal >= FREE_SHIPPING_THRESHOLD || subtotal === 0 ? 0 : SHIPPING_FEE;
  const tax = subtotal * TAX_RATE;
  const total = subtotal + shippingFee + tax;

  const handlePlaceOrder = (e) => {
    e.preventDefault();
    setOrderPlaced(true);
    clearCart();
  };

  if (items.length === 0 && !orderPlaced) {
    return (
      <div className="bg-background text-on-background font-body-md min-h-screen flex flex-col">
        <CheckoutHeader />
        <main className="flex-grow flex items-center justify-center text-center px-margin-mobile">
          <div className="space-y-6">
            <span className="material-symbols-outlined text-6xl text-outline-variant">shopping_bag</span>
            <p className="font-body-lg text-on-surface-variant">Your gift bag is empty.</p>
            <Link
              to="/shop/jewelry"
              className="inline-block bg-primary text-white px-8 py-3 rounded-full font-label-md hover:bg-primary/90 transition-all"
            >
              Start Shopping
            </Link>
          </div>
        </main>
      </div>
    );
  }

  if (orderPlaced) {
    return (
      <div className="bg-background text-on-background font-body-md min-h-screen flex flex-col">
        <CheckoutHeader />
        <main className="flex-grow flex items-center justify-center text-center px-margin-mobile">
          <div className="max-w-md space-y-6">
            <span
              className="material-symbols-outlined text-6xl text-primary"
              style={{ fontVariationSettings: "'FILL' 1" }}
            >
              check_circle
            </span>
            <h1 className="font-headline-lg text-headline-lg text-on-surface">Order Placed</h1>
            <p className="font-body-md text-on-surface-variant">
              Thank you for your order. Your bespoke gift is now being lovingly prepared and wrapped.
            </p>
            <Link
              to="/"
              className="inline-block bg-primary text-white px-8 py-4 rounded-lg font-label-md uppercase tracking-widest hover:bg-primary/90 transition-all"
            >
              Continue Shopping
            </Link>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="bg-background text-on-background font-body-md">
      <CheckoutHeader />
      <main className="checkout-container max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter">
          {/* Left: Form Steps */}
          <div className="lg:col-span-8 space-y-12">
            <nav className="flex items-center justify-start gap-8 overflow-x-auto pb-4">
              {STEPS.map((step, idx) => (
                <React.Fragment key={step}>
                  {idx > 0 && <div className="h-px w-12 bg-outline-variant/50 shrink-0" />}
                  <div
                    className={`flex items-center gap-3 shrink-0 ${
                      idx === 0 ? "text-primary" : "text-outline"
                    }`}
                  >
                    <span
                      className={`flex items-center justify-center w-8 h-8 rounded-full border-2 font-bold text-xs ${
                        idx === 0 ? "border-primary" : "border-outline-variant"
                      }`}
                    >
                      {idx + 1}
                    </span>
                    <span className="font-label-md">{step}</span>
                  </div>
                </React.Fragment>
              ))}
            </nav>

            <form onSubmit={handlePlaceOrder} className="space-y-12">
              {/* Shipping */}
              <section className="space-y-8">
                <div className="flex items-center justify-between border-b border-outline-variant/30 pb-4">
                  <h2 className="font-headline-md text-headline-md text-on-surface">Shipping Information</h2>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="block font-label-md text-on-surface-variant uppercase tracking-wider">
                      First Name
                    </label>
                    <input
                      required
                      className="w-full bg-surface-container-lowest border border-outline-variant rounded-lg p-4 font-body-md form-input-focus"
                      placeholder="Enter first name"
                      type="text"
                      value={shipping.firstName}
                      onChange={(e) => setShipping({ ...shipping, firstName: e.target.value })}
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="block font-label-md text-on-surface-variant uppercase tracking-wider">
                      Last Name
                    </label>
                    <input
                      required
                      className="w-full bg-surface-container-lowest border border-outline-variant rounded-lg p-4 font-body-md form-input-focus"
                      placeholder="Enter last name"
                      type="text"
                      value={shipping.lastName}
                      onChange={(e) => setShipping({ ...shipping, lastName: e.target.value })}
                    />
                  </div>
                  <div className="md:col-span-2 space-y-2">
                    <label className="block font-label-md text-on-surface-variant uppercase tracking-wider">
                      Street Address
                    </label>
                    <input
                      required
                      className="w-full bg-surface-container-lowest border border-outline-variant rounded-lg p-4 font-body-md form-input-focus"
                      placeholder="House number and street name"
                      type="text"
                      value={shipping.address}
                      onChange={(e) => setShipping({ ...shipping, address: e.target.value })}
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="block font-label-md text-on-surface-variant uppercase tracking-wider">
                      City
                    </label>
                    <input
                      required
                      className="w-full bg-surface-container-lowest border border-outline-variant rounded-lg p-4 font-body-md form-input-focus"
                      placeholder="Enter city"
                      type="text"
                      value={shipping.city}
                      onChange={(e) => setShipping({ ...shipping, city: e.target.value })}
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="block font-label-md text-on-surface-variant uppercase tracking-wider">
                      Postcode
                    </label>
                    <input
                      required
                      className="w-full bg-surface-container-lowest border border-outline-variant rounded-lg p-4 font-body-md form-input-focus"
                      placeholder="Enter postcode"
                      type="text"
                      value={shipping.postcode}
                      onChange={(e) => setShipping({ ...shipping, postcode: e.target.value })}
                    />
                  </div>
                  <div className="md:col-span-2 space-y-2">
                    <label className="block font-label-md text-on-surface-variant uppercase tracking-wider">
                      Phone
                    </label>
                    <input
                      required
                      className="w-full bg-surface-container-lowest border border-outline-variant rounded-lg p-4 font-body-md form-input-focus"
                      placeholder="+1 (555) 000-0000"
                      type="tel"
                      value={shipping.phone}
                      onChange={(e) => setShipping({ ...shipping, phone: e.target.value })}
                    />
                  </div>
                </div>
              </section>

              {/* Delivery */}
              <section className="space-y-8 pt-8 border-t border-outline-variant/20">
                <div className="flex items-center justify-between flex-wrap gap-4">
                  <h2 className="font-headline-md text-headline-md text-on-surface">Delivery Scheduling</h2>
                  <span className="bg-primary-container/20 text-primary px-3 py-1 rounded-full text-xs font-bold uppercase tracking-widest">
                    Handmade Prep Time Required
                  </span>
                </div>
                <p className="text-on-surface-variant font-body-md italic">
                  Select a date for your bespoke gift to arrive. We recommend choosing a date 2 days prior to
                  your occasion.
                </p>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {deliveryDates.map((date) => (
                    <button
                      key={date.key}
                      type="button"
                      onClick={() => setSelectedDate(date.key)}
                      className={`flex flex-col items-center justify-center p-4 rounded-xl transition-all bg-surface-container-lowest ${
                        selectedDate === date.key
                          ? "border-2 border-primary shadow-sm"
                          : "border border-outline-variant hover:border-primary"
                      }`}
                    >
                      <span className="font-label-md text-primary">{date.weekday}</span>
                      <span className="font-headline-md text-headline-md">{date.day}</span>
                      <span className="font-label-md opacity-60">{date.month}</span>
                    </button>
                  ))}
                </div>
                <div className="bg-surface-container-low p-6 rounded-xl flex items-start gap-4">
                  <span className="material-symbols-outlined text-primary mt-1">info</span>
                  <div>
                    <h4 className="font-label-md text-on-surface mb-1 uppercase">Gift Message Included</h4>
                    <p className="text-on-surface-variant font-body-md">
                      Your handwritten note on artisanal paper will be prepared alongside your chosen
                      packaging.
                    </p>
                  </div>
                </div>
              </section>

              {/* Payment */}
              <section className="space-y-8 pt-8 border-t border-outline-variant/20">
                <h2 className="font-headline-md text-headline-md text-on-surface">Payment Method</h2>
                <div className="space-y-4">
                  <label
                    className={`flex items-center justify-between p-6 rounded-xl cursor-pointer bg-surface-container-lowest ${
                      paymentMethod === "card" ? "border-2 border-primary" : "border border-outline-variant hover:border-primary"
                    }`}
                  >
                    <div className="flex items-center gap-4">
                      <input
                        className="text-primary focus:ring-primary w-5 h-5"
                        name="payment"
                        type="radio"
                        checked={paymentMethod === "card"}
                        onChange={() => setPaymentMethod("card")}
                      />
                      <div>
                        <span className="block font-label-md text-on-surface uppercase">Credit or Debit Card</span>
                        <span className="text-xs text-on-surface-variant">Visa, Mastercard, AMEX</span>
                      </div>
                    </div>
                    <span className="material-symbols-outlined text-on-surface-variant opacity-40">credit_card</span>
                  </label>

                  {paymentMethod === "card" && (
                    <div className="bg-surface-container-low p-8 rounded-xl space-y-6">
                      <div className="space-y-2">
                        <label className="block font-label-md text-on-surface-variant uppercase tracking-wider">
                          Card Number
                        </label>
                        <div className="relative">
                          <input
                            required
                            className="w-full bg-surface-container-lowest border border-outline-variant rounded-lg p-4 pl-12 font-body-md form-input-focus"
                            placeholder="0000 0000 0000 0000"
                            type="text"
                          />
                          <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant/60">
                            credit_card
                          </span>
                        </div>
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <label className="block font-label-md text-on-surface-variant uppercase tracking-wider">
                            Expiry Date
                          </label>
                          <input
                            required
                            className="w-full bg-surface-container-lowest border border-outline-variant rounded-lg p-4 font-body-md form-input-focus"
                            placeholder="MM/YY"
                            type="text"
                          />
                        </div>
                        <div className="space-y-2">
                          <label className="block font-label-md text-on-surface-variant uppercase tracking-wider">
                            CVV
                          </label>
                          <input
                            required
                            className="w-full bg-surface-container-lowest border border-outline-variant rounded-lg p-4 font-body-md form-input-focus"
                            placeholder="123"
                            type="text"
                          />
                        </div>
                      </div>
                    </div>
                  )}

                  <label
                    className={`flex items-center justify-between p-6 rounded-xl cursor-pointer bg-surface-container-lowest ${
                      paymentMethod === "paypal" ? "border-2 border-primary" : "border border-outline-variant hover:border-primary"
                    }`}
                  >
                    <div className="flex items-center gap-4">
                      <input
                        className="text-primary focus:ring-primary w-5 h-5"
                        name="payment"
                        type="radio"
                        checked={paymentMethod === "paypal"}
                        onChange={() => setPaymentMethod("paypal")}
                      />
                      <div>
                        <span className="block font-label-md text-on-surface uppercase">PayPal</span>
                        <span className="text-xs text-on-surface-variant">Pay with your PayPal account</span>
                      </div>
                    </div>
                    <span className="material-symbols-outlined text-on-surface-variant opacity-40">account_balance_wallet</span>
                  </label>
                </div>
              </section>

              <div className="pt-8">
                <button
                  type="submit"
                  className="w-full md:w-auto bg-primary text-on-primary font-label-md uppercase tracking-widest px-12 py-5 rounded-lg hover:bg-primary/90 transition-all shadow-xl flex items-center justify-center gap-3"
                >
                  Place Your Order &mdash; &#8377;{total.toLocaleString("en-IN", { maximumFractionDigits: 0 })}
                  <span className="material-symbols-outlined">arrow_forward</span>
                </button>
                <p className="mt-4 text-center md:text-left text-xs text-on-surface-variant">
                  By placing your order, you agree to our Terms of Service and Privacy Policy.
                </p>
              </div>
            </form>
          </div>

          {/* Right: Order Summary */}
          <aside className="lg:col-span-4">
            <div className="sticky top-24 space-y-6">
              <div className="bg-surface-container-low border border-outline-variant/30 rounded-2xl p-8 shadow-sm">
                <h3 className="font-headline-md text-headline-md text-on-surface mb-8">Order Summary</h3>
                <div className="space-y-6">
                  {items.map((item) => (
                    <div key={`${item.productId}-${item.color}-${item.customName}`} className="flex gap-4">
                      <div className="w-20 h-24 bg-surface-container-highest rounded-lg flex-shrink-0 overflow-hidden">
                        <img className="w-full h-full object-cover" src={item.image} alt={item.name} />
                      </div>
                      <div className="flex-grow">
                        <h4 className="font-label-md text-on-surface">{item.name}</h4>
                        <p className="text-xs text-on-surface-variant mt-1 italic">Qty {item.quantity}</p>
                        <p className="font-label-md text-primary mt-2">
                          &#8377;{(item.price * item.quantity).toLocaleString("en-IN")}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="mt-8 pt-8 border-t border-outline-variant/30 space-y-4">
                  <div className="flex justify-between font-body-md">
                    <span className="text-on-surface-variant">Subtotal</span>
                    <span className="text-on-surface">&#8377;{subtotal.toLocaleString("en-IN")}</span>
                  </div>
                  <div className="flex justify-between font-body-md">
                    <span className="text-on-surface-variant">Shipping</span>
                    <span className={shippingFee === 0 ? "text-primary font-semibold" : "text-on-surface"}>
                      {shippingFee === 0 ? "Complimentary" : `₹${shippingFee}`}
                    </span>
                  </div>
                  <div className="flex justify-between font-body-md">
                    <span className="text-on-surface-variant">Estimated Tax</span>
                    <span className="text-on-surface">
                      &#8377;{tax.toLocaleString("en-IN", { maximumFractionDigits: 0 })}
                    </span>
                  </div>
                  <div className="flex justify-between font-headline-md text-headline-md pt-4 border-t border-primary/10">
                    <span>Total</span>
                    <span className="text-primary">
                      &#8377;{total.toLocaleString("en-IN", { maximumFractionDigits: 0 })}
                    </span>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="bg-surface-container-low/50 p-4 rounded-xl flex flex-col items-center text-center">
                  <span className="material-symbols-outlined text-primary mb-2">shield_lock</span>
                  <span className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">
                    SSL Secure
                  </span>
                </div>
                <div className="bg-surface-container-low/50 p-4 rounded-xl flex flex-col items-center text-center">
                  <span className="material-symbols-outlined text-primary mb-2">package_2</span>
                  <span className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">
                    Insured Delivery
                  </span>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </main>

      <footer className="bg-surface-container-low mt-section-gap border-t border-outline-variant/20">
        <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop py-12 flex flex-col md:flex-row justify-between items-center gap-6">
          <span className="font-headline-md text-headline-md font-semibold text-primary">Wrap an Wise</span>
          <div className="flex gap-8 text-on-surface-variant font-label-md">
            <a className="hover:text-primary transition-colors" href="#">Privacy</a>
            <a className="hover:text-primary transition-colors" href="#">Returns</a>
            <a className="hover:text-primary transition-colors" href="#">Help</a>
          </div>
          <p className="text-xs text-on-surface-variant opacity-60">
            &copy; 2026 Wrap an Wise. Artfully curated, thoughtfully wrapped.
          </p>
        </div>
      </footer>
    </div>
  );
}

function CheckoutHeader() {
  return (
    <header className="sticky top-0 z-50 bg-background/80 backdrop-blur-md border-b border-outline-variant/30 px-margin-mobile md:px-margin-desktop py-4">
      <div className="max-w-container-max mx-auto flex items-center justify-between">
        <Link className="font-headline-lg text-headline-lg font-bold text-primary tracking-tight" to="/">
          Wrap an Wise
        </Link>
        <div className="flex items-center gap-2 text-on-surface-variant">
          <span className="material-symbols-outlined">lock</span>
          <span className="font-label-md">Secure Checkout</span>
        </div>
      </div>
    </header>
  );
}
