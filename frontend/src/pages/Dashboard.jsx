import React from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { useAuth } from "../context/AuthContext";

const RECENT_ORDERS = [
  {
    id: "WW-89231",
    name: "The Serenity Suite Gift Set",
    date: "Dec 12, 2023",
    status: "Shipped",
    statusClass: "bg-secondary-container text-on-secondary-container",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuA9zzwJRfrh5-Xv0sZQcPUlzZWOitrdLsMghQ5EVpDtnU9vgB8Un_XEBXAa--QZdozyopTryoGpp8ilyA6mJJ-xYtYNz5MFFTdvwSGW1sJBwe_cg7csrYQ7lEAid_JDCHwg84DI5HUw2X7eyzwrti41KNGRt7_LwyXTc-2LbSykjl60lkAjSZ2WDiBJafusQ-80SJ22OxfTrLMKOqWicb6guGuRNdYooQK_8Mff_cSpHoKS5MWL_bos",
    actions: ["Track Package", "Order Details"],
  },
  {
    id: "WW-88104",
    name: "Bespoke Holiday Collection",
    date: "Nov 28, 2023",
    status: "Delivered",
    statusClass: "bg-surface-container-highest text-on-surface-variant",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBF2XGmVbSyv8FYW_KGqzSaqgpRCv1xweTulLiR2mkZ66RrfNnf6M9_oo7sNut5-MZ50Mq7DLS32JvGX-oj1eI59lUaQeVno8utzIIrT4PtGEVt0XYGMqSgcMg_8OgkypPlkb6wy7KYNJpz2kOZsN2i8U5ixIBc7ixrUUfxQxdhkgC2dB_6WGm6jSfebFWpVlBOfDEAzF7pt_bXXvwfBc4C04M97t3jRToJSaJzbmwXZ2Q232MCqhTS",
    actions: ["Reorder Items", "Order Details"],
  },
];

const WISHLIST = [
  {
    name: "Artisan Leather Journal",
    price: "₹6,499",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuC7T8vgL99riN14PdOk2mk4wBiAdeMHFUU3gmYLSB3_T_nLpLcyGK-uYTeczeSJ5HUwNwK5MJ6fqavzKcNj4rCl4cYPYOpytkmglzcGBRfXCRT4_xyr9-KKwGLdchg_crHlwwKmdaUorgazm0VRqRhBvhMyqQx50PLsSwXfKbp9SvHTfLqHxr_wTe-ERcoKO41TIhbTYkVCuIuVLowE39Q6kCt1wG5WKrSVDJ2Clo5X9oxNNBcbD-gE",
  },
  {
    name: "Gold-Leaf Tea Service",
    price: "₹10,499",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDbrh53b7iF7VsRs6Xv3aSC_CLfU74JIt0e3TebfsBcdBqM1yN6aVWeP50Sf60pBgl8eoCbzLjnkz1hwkT8cTFWHywSeY0GRO3i8BkyrQXO5K7K0Z_4-j0KZliraOWDH9_QX5f47vMeB1cK4_UiwBzyNWg1v0t1TH_SMmbh5-gb1uNbdJwQTVY53Mdz6HU4uVrJDPlKMX5_Owuu0wrIt4L8jC-NVAoSKhL2HYHw2aDYdRKJIuijvgDR",
  },
  {
    name: "Crystal Decanter Set",
    price: "₹15,999",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCjvn6eoUvbjMLKZJ244H9Qe2H_eH-apnHUhr1aCrxeLQAMTSUb5HLc-S9LwHgOlyAF2S4X2VKsIADN41Y611INwEdfsiCqj553ZOXZL1MzrQvhboGFw5zSWaXq2YuabnFRsWYSTvoNfE4ceYFHI2L2woTv1HUhpIUJg8HIg00Hu3UkNIDn6k3PwoZx-5r9bB4ct1e5gfqLw3tLROvKH-QIQyqIdiVBRv5fPOeZzru2eEI4qqDT6kTt",
  },
];

const ADDRESSES = [
  {
    label: "Home (Primary)",
    isDefault: true,
    lines: ["1280 Boutique Drive, Apt 4C", "San Francisco, CA 94105", "United States"],
  },
  {
    label: "The Studio",
    isDefault: false,
    lines: ["45 Design Avenue", "Berkeley, CA 94704", "United States"],
  },
];

export default function Dashboard() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  const initials = `${user?.firstName?.[0] || ""}${user?.lastName?.[0] || ""}`.toUpperCase();

  return (
    <div className="bg-background text-on-background font-body-md min-h-screen">
      <Navbar />
      <main className="pt-20 max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop py-12">
        <section className="mb-12">
          <h1 className="font-display-lg text-[32px] md:text-display-lg text-primary mb-2">
            Welcome back, {user?.firstName}
          </h1>
          <p className="font-body-lg text-body-lg text-on-surface-variant">
            Your concierge-curated world of thoughtful gifting.
          </p>
        </section>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter">
          {/* Profile Summary */}
          <div className="lg:col-span-4 bg-surface-container-low rounded-xl p-8 premium-shadow flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-4 mb-6">
                <div className="w-16 h-16 rounded-full border-2 border-primary-container bg-primary text-white flex items-center justify-center font-headline-md text-headline-md">
                  {initials || "?"}
                </div>
                <div>
                  <h2 className="font-headline-md text-headline-md text-primary">
                    {user?.firstName} {user?.lastName}
                  </h2>
                  <p className="font-label-md text-secondary uppercase tracking-widest">Member</p>
                </div>
              </div>
              <div className="space-y-4">
                <div className="flex justify-between items-center py-2 border-b border-outline-variant/30">
                  <span className="text-on-surface-variant font-medium">Orders Placed</span>
                  <span className="font-bold text-primary">{RECENT_ORDERS.length}</span>
                </div>
                <div className="flex justify-between items-center py-2 border-b border-outline-variant/30">
                  <span className="text-on-surface-variant font-medium">Rewards Points</span>
                  <span className="font-bold text-primary">1,450</span>
                </div>
                <div className="flex justify-between items-center py-2">
                  <span className="text-on-surface-variant font-medium">Email</span>
                  <span className="font-bold text-primary truncate max-w-[160px]">{user?.email}</span>
                </div>
              </div>
            </div>
            <div className="mt-8 space-y-3">
              <button className="w-full py-3 bg-primary text-white rounded-lg font-label-md hover:bg-primary/90 transition-all flex items-center justify-center gap-2">
                Edit Profile <span className="material-symbols-outlined text-sm">edit</span>
              </button>
              <button
                onClick={handleLogout}
                className="w-full py-3 border border-outline-variant text-on-surface-variant rounded-lg font-label-md hover:border-primary hover:text-primary transition-all"
              >
                Sign Out
              </button>
            </div>
          </div>

          {/* Recent Orders */}
          <div className="lg:col-span-8 space-y-gutter">
            <div className="bg-surface-container-lowest rounded-xl p-8 premium-shadow">
              <div className="flex justify-between items-end mb-8">
                <h2 className="font-headline-md text-headline-md text-primary">Recent Order History</h2>
                <a className="text-primary font-label-md underline underline-offset-4 hover:opacity-70 transition-opacity" href="#">
                  View All
                </a>
              </div>
              <div className="space-y-6">
                {RECENT_ORDERS.map((order) => (
                  <div
                    key={order.id}
                    className="flex flex-col md:flex-row md:items-center gap-6 p-4 rounded-lg hover:bg-surface-container-low transition-colors border border-transparent hover:border-outline-variant/20"
                  >
                    <div className="w-24 h-24 bg-surface-container-high rounded-lg overflow-hidden flex-shrink-0">
                      <img className="w-full h-full object-cover" src={order.image} alt={order.name} />
                    </div>
                    <div className="flex-grow">
                      <div className="flex justify-between gap-4 mb-1">
                        <h3 className="font-headline-md text-[18px]">{order.name}</h3>
                        <span
                          className={`px-3 py-1 rounded-full text-[12px] font-bold uppercase tracking-wider h-fit whitespace-nowrap ${order.statusClass}`}
                        >
                          {order.status}
                        </span>
                      </div>
                      <p className="text-on-surface-variant text-sm mb-4">
                        Order #{order.id} &bull; Placed {order.date}
                      </p>
                      <div className="flex gap-4">
                        {order.actions.map((action) => (
                          <button
                            key={action}
                            className="text-primary font-label-md text-sm border-b border-primary pb-0.5 hover:opacity-70 transition-opacity"
                          >
                            {action}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Wishlist Preview */}
          <div className="lg:col-span-7 bg-surface-container-low rounded-xl p-8 premium-shadow">
            <div className="flex justify-between items-end mb-8">
              <div>
                <h2 className="font-headline-md text-headline-md text-primary">Wishlist Preview</h2>
                <p className="text-on-surface-variant text-sm">Things you've been eyeing for upcoming occasions.</p>
              </div>
              <a className="text-primary font-label-md underline underline-offset-4 hover:opacity-70 transition-opacity" href="#">
                Full List
              </a>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {WISHLIST.map((item) => (
                <div key={item.name} className="group cursor-pointer">
                  <div className="aspect-square bg-surface-container-lowest rounded-lg overflow-hidden mb-3 premium-shadow transition-transform group-hover:scale-[1.02]">
                    <img className="w-full h-full object-cover" src={item.image} alt={item.name} />
                  </div>
                  <p className="font-label-md text-[13px] text-primary truncate">{item.name}</p>
                  <p className="text-on-surface-variant text-[12px]">{item.price}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Saved Addresses */}
          <div className="lg:col-span-5 bg-surface-container-lowest rounded-xl p-8 premium-shadow">
            <div className="flex justify-between items-end mb-8">
              <h2 className="font-headline-md text-headline-md text-primary">Saved Addresses</h2>
              <button className="text-primary font-label-md flex items-center gap-1 hover:opacity-70 transition-opacity">
                <span className="material-symbols-outlined text-sm">add</span> Add New
              </button>
            </div>
            <div className="space-y-4">
              {ADDRESSES.map((address) => (
                <div
                  key={address.label}
                  className="p-4 border border-outline-variant rounded-lg relative hover:border-primary transition-colors"
                >
                  {address.isDefault && (
                    <span className="absolute top-4 right-4 bg-primary/10 text-primary px-2 py-0.5 rounded text-[10px] font-bold uppercase">
                      Default
                    </span>
                  )}
                  <h4 className="font-bold text-primary mb-1">{address.label}</h4>
                  <p className="text-on-surface-variant text-sm leading-relaxed">
                    {address.lines.map((line) => (
                      <React.Fragment key={line}>
                        {line}
                        <br />
                      </React.Fragment>
                    ))}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
