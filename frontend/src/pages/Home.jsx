import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { fetchProducts } from "../api/products";

const HERO_IMAGE =
  "https://lh3.googleusercontent.com/aida-public/AB6AXuBdYV6rI9U2sDwI_KpNokxDTie_GaT0nVz42YdhnQ8x7a9Yny5zSDUv9LR3fzDXeAoWJEq0gq9AdIgaY70MWPV6vHYwhD7Xv5ZbH4IxMFMlDLhMkzzNDFYmDqfmM2chKm9ORE11Sq1Ftjl36poAzcoqfTpD3Fj6W0m4exoOsAJVOzA_0cPIsU51vV9JcQw_3D3ZE2-qmqCDYkGVW78eY1IjJ1CZF2O2_Ug1hQzhF8Vk0V4-XlfIPDLj";

const GIFT_BUILDER_IMAGE =
  "https://lh3.googleusercontent.com/aida-public/AB6AXuDrXfZSyRmelaaQQumkXT4NLvHExDjV_04I_ea1k4_9VJjPvIcC8Xh19etYHzgi5IiHUnb_6VosA-ZQSq0SX-H5dWGpTrNp_Mx87kQSdiKS10omimdQY2vSw-yAgA0-PALU4FHWsH_ZNYOW4OykiTZQm8exr-ADGyIshrHWpCN7thVwBb4hsJ9QjhBeAPaazuYSjR-c3qUAZ5LJ7s8MXHAB55SpK3r7g-wEpQyWpnFS1KPU3jZ5lyYw";

const OCCASIONS = [
  {
    label: "Jewelry",
    slug: "jewelry",
    caption: "Heirlooms in the making",
    span: "md:col-span-2 md:row-span-2",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBussaxbPfjRtngRnLgBJtLtFygX84QbaPFlPWT6iqt7AetKQYjarsvk8MNM2HElPO1DrFM8v6Lcv2EFRSD45Tum17NtygVqjBzU6pZbQ4C3jJgIpImKgiWDVBW0enpDVYG-2ku8SpzRE-O_Y9GvbiQ5Vgv6C45779hzJL8BSOjAyCRZlSRcXYE3y5ocUboniUdutVdgeYP8KrFjgvaqLlU9ouIbHE5az_Y54CeeX29LXDjbE6ANgpq",
  },
  {
    label: "Bouquets",
    slug: "bouquets",
    caption: "Blooms that linger",
    span: "md:col-span-2",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuB-zw81VPf-vRKc5kKsx4CM-td8-bLAF0lues36i8pgyM3MVg8-Oqdw8V7rk6dNp8ffV10QvwnwEDrI6U2Jm0QKwMvJvf3T2r5lIiQPUW4TXyRyI-E48094lJpheZHkXLwhbnXjfjo_ZhmGnO0pkokqomBzTWpJqvuacSK4Si453PsyVMs0NASUpp9NdeD-OD-fQzv3ruskbDo6OGKJTiXmLroe0LRvSqG8mVHhZMOByN1XppOfskL1",
  },
  {
    label: "Photo Hampers",
    slug: "photo-hampers",
    caption: "",
    span: "",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBvmoIA0fRbrlOJzn17L_VnHID4kjnC0v58s7YlWNa-IAE8xHgu_KZXCM8I5tGKVety1RwLfbMbShACaPZMMRp148X6T_O-Jyq8qTNnWrlAMqgtyxQqQ2P2a9dsRa39WNiukEQRHgEEGQs9lnDXDPC2rF3zkuzNO2rRzWkkcE7hThdx7f2LBzUcjGJ9zkbixJ53UMOuFBas1_bbo4h-Y8fkOl5scNqsM9lT8kKHJybOAnXXhhj-yMAb",
  },
  {
    label: "Valentine Boxes",
    slug: "valentine-boxes",
    caption: "",
    span: "",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuD4V0DabzElbCB4ALFhJDJPNyojYSu7a8_7FkJ9pokn820V3x9quhgc7-tk4wapbfseYajqDJaVoBwN73qzIrQuYFPVv00KiXCOdFUpkyVmEn8zYwmNFXV0bDvN5EphVF4v-2WDyYboBBJTHwMtD5JbKQAlxf6_1hH8pngDovXXS9l0y8Et78bd_J5lCJwfVEvij-LMVyRQBu0jxUpO-ZHgINTGSJb4j6LGG58VLbdLDUpe1EL1LYph",
  },
];

export default function Home() {
  const [featured, setFeatured] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchProducts({ featured: true })
      .then(setFeatured)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="bg-background text-on-background font-body-md overflow-x-hidden">
      <Navbar />
      <main className="pt-20">
        {/* Hero Section */}
        <section className="relative h-[600px] md:h-[870px] w-full overflow-hidden flex items-center">
          <div className="absolute inset-0 z-0">
            <img className="w-full h-full object-cover" src={HERO_IMAGE} alt="Curated gift box" />
            <div className="absolute inset-0 bg-gradient-to-r from-background/90 via-background/40 to-transparent" />
          </div>
          <div className="relative z-10 px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto w-full">
            <div className="max-w-2xl space-y-6">
              <span className="font-label-md text-label-md text-primary tracking-widest uppercase">
                The Spring Collection
              </span>
              <h1 className="font-display-lg text-[32px] md:text-display-lg text-on-surface leading-tight">
                Artfully Curated,
                <br />
                Thoughtfully Wrapped.
              </h1>
              <p className="font-body-lg text-body-lg text-on-surface-variant max-w-lg">
                Discover our signature collection of bespoke hampers and gift sets, designed to turn
                every occasion into a lasting memory.
              </p>
              <div className="flex flex-wrap gap-4 pt-4">
                <Link
                  to="/shop/jewelry"
                  className="bg-primary text-on-primary px-8 py-4 rounded-full font-label-md text-label-md hover:bg-primary-container hover:text-on-primary-container transition-all shadow-lg"
                >
                  Shop Gift Sets
                </Link>
                <a
                  href="#gift-builder"
                  className="border border-secondary text-secondary px-8 py-4 rounded-full font-label-md text-label-md hover:bg-secondary-container transition-all"
                >
                  Bespoke Concierge
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Shop by Occasion */}
        <section className="py-section-gap px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto">
          <div className="flex justify-between items-end mb-12">
            <div className="space-y-2">
              <h2 className="font-headline-lg text-headline-lg text-on-surface">Shop by Occasion</h2>
              <p className="text-on-surface-variant">Find a meaningful gesture for life's special milestones.</p>
            </div>
            <Link className="text-primary font-label-md hover:underline underline-offset-4 hidden sm:block" to="/shop/jewelry">
              View All Occasions
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-4 md:grid-rows-2 gap-gutter md:h-[600px]">
            {OCCASIONS.map((occasion) => (
              <Link
                key={occasion.slug}
                to={`/shop/${occasion.slug}`}
                className={`relative group overflow-hidden rounded-xl bg-surface-container luxury-card-hover cursor-pointer h-[300px] md:h-auto ${occasion.span}`}
              >
                <img
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  src={occasion.image}
                  alt={occasion.label}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-on-surface/60 to-transparent flex flex-col justify-end p-6 md:p-8">
                  <h3 className="text-white font-headline-md text-headline-md mb-1">{occasion.label}</h3>
                  {occasion.caption && <p className="text-white/80 font-body-md">{occasion.caption}</p>}
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* Gift Builder Concierge */}
        <section id="gift-builder" className="bg-surface-container-low py-section-gap overflow-hidden">
          <div className="px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto flex flex-col md:flex-row items-center gap-16">
            <div className="w-full md:w-1/2 editorial-container relative">
              <div className="absolute -top-10 -left-10 w-40 h-40 bg-secondary-container rounded-full opacity-20 blur-3xl" />
              <img
                className="editorial-image w-full h-[400px] md:h-[600px] object-cover rounded-2xl shadow-2xl relative z-10"
                src={GIFT_BUILDER_IMAGE}
                alt="Tying a ribbon on a personalized gift box"
              />
            </div>
            <div className="w-full md:w-1/2 space-y-8">
              <span className="font-label-md text-label-md text-secondary tracking-widest uppercase">
                The Personal Touch
              </span>
              <h2 className="font-display-lg text-[32px] md:text-display-lg text-on-surface leading-tight">
                The Gift Builder Concierge
              </h2>
              <p className="font-body-lg text-body-lg text-on-surface-variant leading-relaxed">
                Experience our bespoke multi-step gifting journey. From selecting premium artisanal
                products to choosing hand-pressed papers and ribbons, we help you craft a narrative of
                thoughtfulness.
              </p>
              <ul className="space-y-4">
                <li className="flex items-start gap-4">
                  <span className="material-symbols-outlined text-primary mt-1">auto_awesome</span>
                  <div>
                    <h4 className="font-headline-md text-[20px] text-on-surface">Curated Selection</h4>
                    <p className="text-on-surface-variant">Handpicked items from boutique makers around the world.</p>
                  </div>
                </li>
                <li className="flex items-start gap-4">
                  <span className="material-symbols-outlined text-primary mt-1">edit_note</span>
                  <div>
                    <h4 className="font-headline-md text-[20px] text-on-surface">Handwritten Notes</h4>
                    <p className="text-on-surface-variant">Your message penned with care on premium vellum cardstock.</p>
                  </div>
                </li>
              </ul>
              <Link
                to="/shop/jewelry"
                className="inline-flex items-center bg-on-surface text-background px-10 py-5 rounded-full font-label-md text-label-md hover:bg-primary transition-all shadow-md group"
              >
                Build Your Gift{" "}
                <span className="ml-2 inline-block transition-transform group-hover:translate-x-2">&rarr;</span>
              </Link>
            </div>
          </div>
        </section>

        {/* Most Loved Gifts */}
        <section className="py-section-gap px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto">
          <div className="text-center mb-16 space-y-4">
            <h2 className="font-display-lg text-[32px] md:text-display-lg text-on-surface">Most Loved Gifts</h2>
            <div className="w-24 h-1 bg-primary mx-auto rounded-full" />
          </div>
          {loading && <p className="font-body-md text-on-surface-variant text-center">Loading...</p>}
          {error && <p className="font-body-md text-error text-center">{error}</p>}
          {!loading && !error && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter">
              {featured.map((product) => (
                <Link key={product._id} to={`/product/${product.slug}`} className="group cursor-pointer">
                  <div className="relative overflow-hidden rounded-xl bg-surface-container aspect-[3/4] mb-4 shadow-sm luxury-card-hover">
                    <img
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      src={product.images?.[0]}
                      alt={product.name}
                    />
                    <span className="absolute bottom-4 left-1/2 -translate-x-1/2 w-[85%] bg-white/90 backdrop-blur-md py-3 rounded-lg text-primary font-label-md text-center opacity-0 translate-y-4 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0">
                      Quick Add
                    </span>
                    {product.featured && (
                      <span className="absolute top-4 left-4 bg-primary text-white text-[10px] uppercase font-bold px-3 py-1 rounded-full">
                        Bestseller
                      </span>
                    )}
                  </div>
                  <h3 className="font-headline-md text-[18px] text-center text-on-surface">{product.name}</h3>
                  <p className="text-on-surface-variant text-center font-body-md mt-1">
                    &#8377;{product.price.toLocaleString("en-IN")}
                  </p>
                </Link>
              ))}
            </div>
          )}
        </section>

        {/* Testimonial */}
        <section className="py-section-gap bg-primary-container/10">
          <div className="px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto text-center">
            <span
              className="material-symbols-outlined text-primary text-5xl mb-8"
              style={{ fontVariationSettings: "'FILL' 1" }}
            >
              format_quote
            </span>
            <div className="max-w-3xl mx-auto space-y-8">
              <p className="font-headline-md text-headline-md italic leading-relaxed text-on-surface">
                "The attention to detail at Wrap an Wise is unparalleled. I sent a bespoke corporate hamper to a
                client, and the feedback was incredible. It wasn't just a gift; it was a sensory experience."
              </p>
              <div className="flex items-center justify-center gap-4">
                <div className="w-12 h-12 rounded-full bg-tertiary-container flex items-center justify-center font-bold text-on-tertiary-container">
                  AT
                </div>
                <div className="text-left">
                  <h5 className="font-label-md text-on-surface">Alexandra Thorne</h5>
                  <p className="text-[12px] text-on-surface-variant">Creative Director, Lumi&egrave;re Studio</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Newsletter */}
        <section className="py-section-gap px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto">
          <div className="relative bg-surface-container rounded-3xl overflow-hidden p-12 md:p-24 flex flex-col md:flex-row items-center gap-12">
            <div className="w-full md:w-1/2 space-y-6 relative z-10">
              <h2 className="font-display-lg text-[32px] md:text-display-lg text-on-surface">Join the Inner Circle</h2>
              <p className="font-body-lg text-body-lg text-on-surface-variant">
                Receive exclusive access to new seasonal collections, gifting tips, and member-only bespoke offers.
              </p>
            </div>
            <div className="w-full md:w-1/2 relative z-10">
              <form className="flex flex-col sm:flex-row gap-4">
                <input
                  className="flex-1 px-6 py-4 bg-background border border-outline-variant rounded-full focus:ring-1 focus:ring-primary focus:border-primary outline-none transition-all"
                  placeholder="Your email address"
                  type="email"
                />
                <button
                  type="submit"
                  className="bg-primary text-on-primary px-10 py-4 rounded-full font-label-md hover:bg-on-primary-container transition-all"
                >
                  Subscribe
                </button>
              </form>
              <p className="text-[12px] text-on-surface-variant mt-4 px-6 italic">
                Respecting your privacy is part of our thoughtfulness. Unsubscribe at any time.
              </p>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
