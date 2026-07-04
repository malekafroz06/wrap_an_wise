import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { fetchProductBySlug, fetchProducts } from "../api/products";
import { useCart } from "../context/CartContext";

const WHATSAPP_NUMBER = import.meta.env.VITE_WHATSAPP_NUMBER || "911234567890";

const TABS = ["Description", "Details & Materials", "Reviews"];

const STATIC_REVIEWS = [
  {
    initials: "EM",
    name: "Eleanor M.",
    role: "Verified Buyer",
    stars: 5,
    quote:
      "The packaging alone is a masterpiece. My sister was moved to tears by the personalized message and the sheer beauty of the presentation. Absolute perfection.",
  },
  {
    initials: "JW",
    name: "James W.",
    role: "Corporate Client",
    stars: 5,
    quote:
      "Sophisticated, timeless, and surprisingly personal. The photo upload feature worked flawlessly. Highly recommend for corporate gifting.",
  },
  {
    initials: "SC",
    name: "Sarah C.",
    role: "Verified Buyer",
    stars: 4,
    quote:
      "A truly premium experience. Shipping was exactly on the date I requested. Wrap an Wise is now my go-to.",
  },
];

function StarRow({ count = 5 }) {
  return (
    <div className="flex text-primary">
      {Array.from({ length: 5 }).map((_, i) => (
        <span
          key={i}
          className="material-symbols-outlined text-[16px]"
          style={{ fontVariationSettings: `'FILL' ${i < count ? 1 : 0}` }}
        >
          star
        </span>
      ))}
    </div>
  );
}

export default function ProductDetail() {
  const { slug } = useParams();
  const { addItem } = useCart();
  const [product, setProduct] = useState(null);
  const [related, setRelated] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [activeImage, setActiveImage] = useState(0);
  const [activeTab, setActiveTab] = useState(0);
  const [customName, setCustomName] = useState("");
  const [customMessage, setCustomMessage] = useState("");
  const [color, setColor] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);

  useEffect(() => {
    setLoading(true);
    setError("");
    setActiveImage(0);
    setActiveTab(0);
    setCustomName("");
    setCustomMessage("");
    setColor("");
    setQuantity(1);
    setAdded(false);
    fetchProductBySlug(slug)
      .then((data) => {
        setProduct(data);
        setColor(data.customization?.colorOptions?.[0] || "");
        fetchProducts({ category: data.category })
          .then((list) => setRelated(list.filter((p) => p.slug !== slug).slice(0, 4)))
          .catch(() => setRelated([]));
      })
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [slug]);

  const handleAddToCart = () => {
    addItem({
      productId: product._id,
      slug: product.slug,
      name: product.name,
      price: product.price,
      image: product.images?.[0],
      quantity,
      color,
      customName,
      customMessage,
    });
    setAdded(true);
  };

  const whatsappHref = product
    ? `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
        `Hi! I'd like to enquire about "${product.name}" (₹${product.price.toLocaleString("en-IN")}).` +
          (customName ? ` Name: ${customName}.` : "") +
          (customMessage ? ` Message: ${customMessage}.` : "") +
          (color ? ` Color: ${color}.` : "")
      )}`
    : "#";

  return (
    <div className="bg-background text-on-background font-body-md min-h-screen">
      <Navbar />
      <main className="pt-20 max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop py-12">
        {loading && <p className="font-body-md text-on-surface-variant text-center">Loading...</p>}
        {error && <p className="font-body-md text-error text-center">{error}</p>}

        {!loading && !error && product && (
          <>
            {/* Breadcrumbs */}
            <nav className="flex items-center gap-2 text-on-surface-variant font-label-md mb-8">
              <Link className="hover:text-primary" to="/">Home</Link>
              <span className="material-symbols-outlined text-[14px]">chevron_right</span>
              <Link className="hover:text-primary" to={`/shop/${product.category}`}>
                {product.category}
              </Link>
              <span className="material-symbols-outlined text-[14px]">chevron_right</span>
              <span className="text-primary font-bold">{product.name}</span>
            </nav>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
              {/* Gallery */}
              <div className="lg:col-span-7 space-y-4">
                <div className="relative aspect-square overflow-hidden rounded-xl bg-surface-container-low premium-shadow group">
                  <img
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    src={product.images[activeImage]}
                    alt={product.name}
                  />
                  <button className="absolute top-4 right-4 bg-white/80 p-2 rounded-full shadow-sm hover:bg-white transition-colors">
                    <span className="material-symbols-outlined text-primary">favorite</span>
                  </button>
                </div>
                {product.images.length > 1 && (
                  <div className="grid grid-cols-4 gap-4">
                    {product.images.map((img, idx) => (
                      <button
                        key={img}
                        type="button"
                        onClick={() => setActiveImage(idx)}
                        className={`aspect-square rounded-lg overflow-hidden border-2 transition-opacity ${
                          idx === activeImage ? "border-primary" : "border-transparent hover:opacity-80"
                        }`}
                      >
                        <img className="w-full h-full object-cover" src={img} alt={`${product.name} ${idx + 1}`} />
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Details */}
              <div className="lg:col-span-5 flex flex-col">
                <div className="mb-6">
                  <span className="font-label-md text-primary uppercase tracking-widest mb-2 block">
                    Premium Collection
                  </span>
                  <h1 className="font-headline-lg text-headline-lg text-on-surface mb-2">{product.name}</h1>
                  <div className="flex items-center gap-4 mb-4">
                    <StarRow count={5} />
                    <span className="text-on-surface-variant font-label-md">(48 Reviews)</span>
                  </div>
                  <p className="text-primary font-headline-md text-headline-md">
                    &#8377;{product.price.toLocaleString("en-IN")}
                  </p>
                </div>

                <div className="space-y-8">
                  {/* Personalize */}
                  <div className="p-6 bg-surface-container-lowest rounded-xl border border-outline-variant/30 premium-shadow">
                    <h3 className="font-headline-md text-[18px] mb-4 flex items-center gap-2">
                      <span className="material-symbols-outlined text-primary">edit_note</span>
                      Personalize Your Gift
                    </h3>

                    {product.customization?.colorOptions?.length > 0 && (
                      <div className="mb-6">
                        <label className="block font-label-md text-on-surface-variant uppercase mb-2">
                          Color / Finish
                        </label>
                        <div className="flex flex-wrap gap-2">
                          {product.customization.colorOptions.map((option) => (
                            <button
                              key={option}
                              type="button"
                              onClick={() => setColor(option)}
                              className={`px-4 py-2 border rounded-full font-label-md text-[12px] uppercase tracking-widest transition-colors ${
                                color === option
                                  ? "border-primary bg-primary text-white"
                                  : "border-outline-variant hover:border-primary"
                              }`}
                            >
                              {option}
                            </button>
                          ))}
                        </div>
                      </div>
                    )}

                    {product.customization?.allowName && (
                      <div className="mb-6">
                        <label className="block font-label-md text-on-surface-variant uppercase mb-2">
                          Recipient's Name
                        </label>
                        <input
                          className="w-full bg-surface border-0 border-b border-outline-variant focus:ring-0 form-input-focus px-0 py-2 text-body-md"
                          placeholder="Enter name for engraving"
                          type="text"
                          value={customName}
                          onChange={(e) => setCustomName(e.target.value)}
                        />
                      </div>
                    )}

                    {product.customization?.allowMessage && (
                      <div className="mb-2">
                        <label className="block font-label-md text-on-surface-variant uppercase mb-2">
                          Gift Message
                        </label>
                        <textarea
                          className="w-full bg-surface border-0 border-b border-outline-variant focus:ring-0 form-input-focus px-0 py-2 text-body-md resize-none"
                          placeholder="Write your heartfelt message here..."
                          rows={3}
                          value={customMessage}
                          onChange={(e) => setCustomMessage(e.target.value)}
                        />
                      </div>
                    )}
                  </div>

                  {/* Quantity & Cart */}
                  <div className="space-y-4">
                    <div className="flex items-center gap-4">
                      <div className="flex items-center border border-outline-variant rounded-full h-12">
                        <button
                          type="button"
                          onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                          className="w-12 h-full flex items-center justify-center hover:text-primary transition-colors"
                        >
                          <span className="material-symbols-outlined">remove</span>
                        </button>
                        <span className="w-12 text-center font-bold">{quantity}</span>
                        <button
                          type="button"
                          onClick={() => setQuantity((q) => q + 1)}
                          className="w-12 h-full flex items-center justify-center hover:text-primary transition-colors"
                        >
                          <span className="material-symbols-outlined">add</span>
                        </button>
                      </div>
                      <button
                        type="button"
                        onClick={handleAddToCart}
                        disabled={!product.inStock}
                        className="flex-1 bg-primary text-white font-label-md h-12 rounded-full hover:bg-primary/90 transition-all shadow-md active:scale-95 flex items-center justify-center gap-2 disabled:opacity-60"
                      >
                        <span className="material-symbols-outlined">shopping_bag</span>
                        {!product.inStock ? "Out of Stock" : added ? "Added to Bag" : "Add to Cart"}
                      </button>
                    </div>
                    <a
                      href={whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full border-2 border-primary text-primary font-label-md h-12 rounded-full hover:bg-primary hover:text-white transition-all flex items-center justify-center uppercase tracking-widest"
                    >
                      Enquire on WhatsApp
                    </a>
                  </div>

                  <div className="border-t border-outline-variant pt-6 space-y-4">
                    <div className="flex items-center gap-3 text-on-surface-variant">
                      <span className="material-symbols-outlined text-primary">local_shipping</span>
                      <p className="text-body-md">Complimentary boutique shipping on orders over &#8377;150</p>
                    </div>
                    <div className="flex items-center gap-3 text-on-surface-variant">
                      <span className="material-symbols-outlined text-primary">verified</span>
                      <p className="text-body-md">Bespoke luxury packaging included</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Tabs */}
            <section className="mt-24">
              <div className="flex border-b border-outline-variant mb-8 overflow-x-auto">
                {TABS.map((tab, idx) => (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => setActiveTab(idx)}
                    className={`px-8 py-4 font-label-md uppercase whitespace-nowrap transition-colors ${
                      activeTab === idx
                        ? "text-primary border-b-2 border-primary"
                        : "text-on-surface-variant hover:text-primary"
                    }`}
                  >
                    {tab}
                    {tab === "Reviews" ? ` (${STATIC_REVIEWS.length})` : ""}
                  </button>
                ))}
              </div>

              {activeTab === 0 && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                  <div className="space-y-6">
                    <h2 className="font-headline-md text-headline-md">Curated for Elegance</h2>
                    <p className="text-body-lg leading-relaxed text-on-surface-variant">
                      {product.description}
                    </p>
                  </div>
                  <div className="rounded-2xl overflow-hidden aspect-[4/3] premium-shadow">
                    <img
                      className="w-full h-full object-cover"
                      src={product.images[Math.min(1, product.images.length - 1)]}
                      alt={`${product.name} lifestyle`}
                    />
                  </div>
                </div>
              )}

              {activeTab === 1 && (
                <div className="max-w-2xl space-y-4">
                  <p className="text-body-lg leading-relaxed text-on-surface-variant">
                    {product.shortDescription}
                  </p>
                  <ul className="space-y-3 font-body-md">
                    {product.customization?.colorOptions?.length > 0 && (
                      <li className="flex items-center gap-3">
                        <span className="w-1.5 h-1.5 bg-primary rounded-full" />
                        Available in {product.customization.colorOptions.join(", ")}
                      </li>
                    )}
                    <li className="flex items-center gap-3">
                      <span className="w-1.5 h-1.5 bg-primary rounded-full" />
                      Gold-Tipped Silk Ribbon Closure
                    </li>
                    <li className="flex items-center gap-3">
                      <span className="w-1.5 h-1.5 bg-primary rounded-full" />
                      Premium Matte-Finish Packaging
                    </li>
                  </ul>
                </div>
              )}

              {activeTab === 2 && (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                  {STATIC_REVIEWS.map((review) => (
                    <div key={review.initials} className="p-8 bg-surface-container-low rounded-2xl space-y-4">
                      <StarRow count={review.stars} />
                      <p className="text-body-md italic text-on-surface">&ldquo;{review.quote}&rdquo;</p>
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-tertiary-container flex items-center justify-center font-bold text-on-tertiary-container">
                          {review.initials}
                        </div>
                        <div>
                          <p className="font-bold text-sm">{review.name}</p>
                          <p className="text-xs text-on-surface-variant">{review.role}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </section>

            {/* Related Products */}
            {related.length > 0 && (
              <section className="mt-24">
                <h2 className="font-headline-md text-headline-md mb-10">You May Also Adore</h2>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-gutter">
                  {related.map((item) => (
                    <Link key={item._id} to={`/product/${item.slug}`} className="group cursor-pointer">
                      <div className="aspect-[3/4] rounded-xl overflow-hidden bg-surface-container-low mb-4 relative">
                        <img
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                          src={item.images?.[0]}
                          alt={item.name}
                        />
                      </div>
                      <h3 className="font-bold text-sm mb-1 group-hover:text-primary transition-colors">
                        {item.name}
                      </h3>
                      <p className="text-primary font-bold">&#8377;{item.price.toLocaleString("en-IN")}</p>
                    </Link>
                  ))}
                </div>
              </section>
            )}
          </>
        )}
      </main>
      <Footer />
    </div>
  );
}
