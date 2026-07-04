require("dotenv").config();
const mongoose = require("mongoose");
const Product = require("../models/Product");

const placeholderImage = (label, bg = "1b1c19", fg = "fbf9f4") =>
  `https://placehold.co/800x1000/${bg}/${fg}?text=${encodeURIComponent(label)}`;

const products = [
  {
    name: "Aurelia Pearl Drop Earrings",
    slug: "aurelia-pearl-drop-earrings",
    category: "jewelry",
    shortDescription: "Freshwater pearls set in a hand-finished gold vermeil drop.",
    description:
      "A quietly luxurious pair of drop earrings featuring hand-selected freshwater pearls and 18k gold vermeil settings. Finished and boxed by hand for gifting.",
    price: 1899,
    images: [placeholderImage("Aurelia Earrings"), placeholderImage("Aurelia Detail")],
    customization: { allowName: false, allowMessage: true, colorOptions: ["Gold Vermeil", "Silver"] },
    featured: true,
  },
  {
    name: "Ledger Chain Bracelet",
    slug: "ledger-chain-bracelet",
    category: "jewelry",
    shortDescription: "A minimalist link bracelet with an engravable clasp.",
    description:
      "Solid brass chain bracelet with a matte finish and an engravable clasp tag — a lasting companion piece for anniversaries or milestones.",
    price: 2499,
    images: [placeholderImage("Ledger Bracelet"), placeholderImage("Bracelet Clasp")],
    customization: { allowName: true, allowMessage: false, colorOptions: ["Gold", "Rose Gold", "Silver"] },
    featured: false,
  },
  {
    name: "Solstice Birthstone Pendant",
    slug: "solstice-birthstone-pendant",
    category: "jewelry",
    shortDescription: "A single birthstone pendant on a fine box chain.",
    description:
      "Choose a birthstone to mark a milestone — set in a delicate bezel on an adjustable fine box chain, presented in our signature ledger box.",
    price: 3299,
    images: [placeholderImage("Solstice Pendant"), placeholderImage("Pendant Detail")],
    customization: { allowName: false, allowMessage: true, colorOptions: ["Gold", "Silver"] },
    featured: true,
  },
  {
    name: "Velvet Rose Ensemble",
    slug: "velvet-rose-ensemble",
    category: "bouquets",
    shortDescription: "Two dozen garden roses wrapped in charcoal kraft.",
    description:
      "A dense, editorial arrangement of two dozen garden roses in a single tonal palette, wrapped in our signature charcoal kraft and silk ribbon.",
    price: 1499,
    images: [placeholderImage("Velvet Rose"), placeholderImage("Rose Detail")],
    customization: { allowName: false, allowMessage: true, colorOptions: ["Crimson", "Blush", "Ivory"] },
    featured: true,
  },
  {
    name: "Wildflower Reverie Bouquet",
    slug: "wildflower-reverie-bouquet",
    category: "bouquets",
    shortDescription: "A loose, seasonal wildflower arrangement.",
    description:
      "An effortless, garden-gathered mix of seasonal wildflowers and foliage, hand-tied and finished with a linen wrap.",
    price: 1199,
    images: [placeholderImage("Wildflower Reverie"), placeholderImage("Wildflower Detail")],
    customization: { allowName: false, allowMessage: true, colorOptions: [] },
    featured: false,
  },
  {
    name: "Eternal Bloom Preserved Roses",
    slug: "eternal-bloom-preserved-roses",
    category: "bouquets",
    shortDescription: "Preserved roses in a keepsake glass dome.",
    description:
      "Real roses preserved to last a year or more, arranged beneath a glass dome — a lasting alternative to a traditional bouquet.",
    price: 2799,
    images: [placeholderImage("Eternal Bloom"), placeholderImage("Bloom Dome")],
    customization: { allowName: false, allowMessage: true, colorOptions: ["Crimson", "Blush", "Champagne"] },
    featured: true,
  },
  {
    name: "Memory Lane Photo Hamper",
    slug: "memory-lane-photo-hamper",
    category: "photo-hampers",
    shortDescription: "A curated hamper built around a printed photo book.",
    description:
      "A hand-packed hamper centered on a custom-printed photo book, paired with artisanal treats and a hand-lettered note card.",
    price: 2199,
    images: [placeholderImage("Memory Lane"), placeholderImage("Hamper Contents")],
    customization: { allowName: true, allowMessage: true, colorOptions: [] },
    featured: true,
  },
  {
    name: "Polaroid Moments Box",
    slug: "polaroid-moments-box",
    category: "photo-hampers",
    shortDescription: "A keepsake box for printed polaroid-style photos.",
    description:
      "A compact keepsake box designed to hold a curated set of printed polaroid-style photographs, with a personalized cover plate.",
    price: 1699,
    images: [placeholderImage("Polaroid Moments"), placeholderImage("Polaroid Detail")],
    customization: { allowName: true, allowMessage: false, colorOptions: ["Charcoal", "Cream"] },
    featured: false,
  },
  {
    name: "The Keepsake Chronicle",
    slug: "the-keepsake-chronicle",
    category: "photo-hampers",
    shortDescription: "A leather-bound photo album with a gifting hamper.",
    description:
      "A leather-bound album for printed photographs, hand-packed alongside a small selection of artisanal treats for a complete keepsake gift.",
    price: 2599,
    images: [placeholderImage("Keepsake Chronicle"), placeholderImage("Chronicle Detail")],
    customization: { allowName: true, allowMessage: true, colorOptions: ["Charcoal", "Tan"] },
    featured: false,
  },
  {
    name: "Crimson Affection Box",
    slug: "crimson-affection-box",
    category: "valentine-boxes",
    shortDescription: "A Valentine's hamper of chocolates, roses, and a note.",
    description:
      "Our signature Valentine's box — a single preserved rose, a selection of artisanal chocolates, and a hand-lettered note, packed in deep crimson.",
    price: 1899,
    images: [placeholderImage("Crimson Affection"), placeholderImage("Affection Detail")],
    customization: { allowName: false, allowMessage: true, colorOptions: [] },
    featured: true,
  },
  {
    name: "Whispers of Amour Hamper",
    slug: "whispers-of-amour-hamper",
    category: "valentine-boxes",
    shortDescription: "A layered hamper of chocolate, tea, and a candle.",
    description:
      "A layered gifting hamper featuring artisanal chocolate, a loose-leaf tea blend, and a hand-poured candle — a quiet evening in a box.",
    price: 2299,
    images: [placeholderImage("Whispers of Amour"), placeholderImage("Amour Detail")],
    customization: { allowName: false, allowMessage: true, colorOptions: [] },
    featured: false,
  },
  {
    name: "The Devotion Edit",
    slug: "the-devotion-edit",
    category: "valentine-boxes",
    shortDescription: "Our largest Valentine's box, jewelry included.",
    description:
      "Our most complete Valentine's offering: a piece of fine jewelry, preserved roses, artisanal chocolates, and a hand-lettered note, in one curated box.",
    price: 2999,
    images: [placeholderImage("Devotion Edit"), placeholderImage("Devotion Detail")],
    customization: { allowName: false, allowMessage: true, colorOptions: ["Gold", "Silver"] },
    featured: true,
  },
];

const seed = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("MongoDB connected for seeding");

    await Product.deleteMany({});
    await Product.insertMany(products);

    console.log(`Seeded ${products.length} products`);
    process.exit(0);
  } catch (error) {
    console.error("Seeding failed:", error.message);
    process.exit(1);
  }
};

seed();
