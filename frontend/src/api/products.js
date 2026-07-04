const API_BASE = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

async function request(path) {
  const res = await fetch(`${API_BASE}${path}`);
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(data.message || "Something went wrong. Please try again.");
  }
  return data;
}

export const fetchProducts = ({ category, featured } = {}) => {
  const params = new URLSearchParams();
  if (category) params.set("category", category);
  if (featured !== undefined) params.set("featured", String(featured));
  const query = params.toString();
  return request(`/products${query ? `?${query}` : ""}`);
};

export const fetchProductBySlug = (slug) => request(`/products/${slug}`);
