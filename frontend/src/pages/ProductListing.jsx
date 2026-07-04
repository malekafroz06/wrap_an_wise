import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import ProductCard from "../components/ProductCard";
import { fetchProducts } from "../api/products";

const CATEGORY_LABELS = {
  jewelry: "Jewelry",
  bouquets: "Bouquets",
  "photo-hampers": "Photo Hampers",
  "valentine-boxes": "Valentine Boxes",
};

const CATEGORIES = Object.entries(CATEGORY_LABELS).map(([slug, label]) => ({ slug, label }));

export default function ProductListing() {
  const { category } = useParams();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    setLoading(true);
    setError("");
    fetchProducts({ category })
      .then(setProducts)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [category]);

  const label = CATEGORY_LABELS[category] || category;

  return (
    <div className="bg-background text-on-surface font-body-md min-h-screen">
      <Navbar showSearch />
      <main className="pt-20 max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop py-8">
        {/* Breadcrumbs */}
        <nav className="flex items-center gap-2 mb-12 text-on-surface-variant font-label-md text-label-md">
          <Link className="hover:text-primary transition-colors" to="/">Home</Link>
          <span className="material-symbols-outlined text-[16px]">chevron_right</span>
          <span className="text-primary font-bold">{label}</span>
        </nav>

        <div className="flex flex-col lg:flex-row gap-12">
          {/* Sidebar Filters */}
          <aside className="w-full lg:w-64 flex-shrink-0">
            <div className="sticky top-28 space-y-10">
              <div className="flex items-center justify-between">
                <h2 className="font-headline-md text-headline-md text-primary">Filters</h2>
                <button className="text-label-md font-label-md text-on-surface-variant hover:text-primary transition-colors">
                  Clear All
                </button>
              </div>

              <div className="space-y-4">
                <h3 className="font-label-md text-label-md uppercase tracking-widest text-on-surface-variant border-b border-outline-variant/30 pb-2">
                  Category
                </h3>
                <div className="space-y-3">
                  {CATEGORIES.map((cat) => (
                    <Link
                      key={cat.slug}
                      to={`/shop/${cat.slug}`}
                      className="flex items-center gap-3 group"
                    >
                      <input
                        readOnly
                        type="checkbox"
                        checked={cat.slug === category}
                        className="w-4 h-4 rounded border-outline text-primary focus:ring-primary-container"
                      />
                      <span className="font-body-md text-body-md group-hover:text-primary transition-colors">
                        {cat.label}
                      </span>
                    </Link>
                  ))}
                </div>
              </div>

              <div className="space-y-4">
                <h3 className="font-label-md text-label-md uppercase tracking-widest text-on-surface-variant border-b border-outline-variant/30 pb-2">
                  Recipient
                </h3>
                <div className="flex flex-wrap gap-2">
                  {["For Her", "For Him", "For Couples", "Corporate"].map((tag) => (
                    <button
                      key={tag}
                      type="button"
                      className="px-4 py-1.5 rounded-full bg-surface-container text-on-surface-variant font-label-md text-[12px] hover:bg-secondary-container transition-colors"
                    >
                      {tag}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-4">
                <h3 className="font-label-md text-label-md uppercase tracking-widest text-on-surface-variant border-b border-outline-variant/30 pb-2">
                  Price Range
                </h3>
                <div className="pt-4">
                  <input
                    className="w-full accent-primary h-1 bg-surface-container-highest rounded-lg appearance-none cursor-pointer"
                    type="range"
                  />
                  <div className="flex justify-between mt-4 text-on-surface-variant font-label-md">
                    <span>&#8377;0</span>
                    <span>&#8377;10,000+</span>
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <h3 className="font-label-md text-label-md uppercase tracking-widest text-on-surface-variant border-b border-outline-variant/30 pb-2">
                  Occasion
                </h3>
                <select className="w-full bg-surface-container-low border-none rounded-lg font-body-md py-3 focus:ring-1 focus:ring-primary">
                  <option>All Occasions</option>
                  <option>Birthday</option>
                  <option>Anniversary</option>
                  <option>New Home</option>
                  <option>Wedding</option>
                </select>
              </div>
            </div>
          </aside>

          {/* Product Grid */}
          <div className="flex-1">
            <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
              <p className="font-body-md text-body-md text-on-surface-variant">
                Showing <span className="font-bold text-on-surface">{products.length}</span> thoughtfully
                curated gifts
              </p>
              <div className="flex items-center gap-4">
                <span className="font-label-md text-label-md text-on-surface-variant whitespace-nowrap">
                  Sort By:
                </span>
                <select className="bg-transparent border-none font-label-md text-primary focus:ring-0 cursor-pointer">
                  <option>Newest Arrival</option>
                  <option>Price: Low to High</option>
                  <option>Price: High to Low</option>
                  <option>Most Popular</option>
                </select>
              </div>
            </div>

            {loading && <p className="font-body-md text-on-surface-variant text-center">Loading...</p>}
            {error && <p className="font-body-md text-error text-center">{error}</p>}
            {!loading && !error && products.length === 0 && (
              <p className="font-body-md text-on-surface-variant text-center">
                No products in this collection yet &mdash; check back soon.
              </p>
            )}
            {!loading && !error && products.length > 0 && (
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-gutter">
                {products.map((product) => (
                  <ProductCard key={product._id} product={product} />
                ))}
              </div>
            )}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
