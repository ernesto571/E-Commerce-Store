// api.js
const BASE_URL = "https://dummyjson.com";

// 🏆 Trending Products (Top Rating)
export async function getTrendingProducts(limit = 30) {
  const res = await fetch(`${BASE_URL}/products?limit=100`);
  const data = await res.json();
  return data.products
    .sort((a, b) => b.rating - a.rating)
    .slice(0, limit);
}

// 🆕 New Arrivals (Newest by ID)
export async function getNewArrivals(limit = 30) {
  const res = await fetch(`${BASE_URL}/products?limit=100`);
  const data = await res.json();
  return data.products
    .sort((a, b) => b.id - a.id) // Higher ID = newer
    .slice(0, limit);
}

// 🔥 Best Sellers (Simulated by High Rating + Discount)
export async function getBestSellers(limit = 8) {
  const res = await fetch(`${BASE_URL}/products?limit=100`);
  const data = await res.json();
  console.log(data.products)

  return data.products
    .filter(p => p.rating > 4.5 && p.discountPercentage > 5)
    .slice(0, limit);
}

// 💸 Discounted Products
export async function getDiscountedProducts(limit = 30) {
  const res = await fetch(`${BASE_URL}/products?limit=100`);
  const data = await res.json();

  return data.products
    .filter(p => p.discountPercentage > 0)
    .sort((a, b) => b.discountPercentage - a.discountPercentage)
    .slice(0, limit);
}

// 📂 Get All Categories
export async function getCategories() {
  const res = await fetch(`${BASE_URL}/products/categories`);
  return res.json();
}

// 📂 Get Products by Category
export async function getProductsByCategory(category, limit = 30) {
  const res = await fetch(`${BASE_URL}/products/category/${category}?limit=${limit}`);
  const data = await res.json();
  return data.products;
}

// Get by keyword
export async function searchProducts(keyword) {
  try {
    const res = await fetch(`https://dummyjson.com/products/search?q=${encodeURIComponent(keyword)}`);
    if (!res.ok) throw new Error("Failed to fetch products");
    return await res.json();
  } catch (error) {
    console.error(error);
    return { products: [] };
  }
}

// Get full product details by ID
export const getProductDetails = async (id) => {
  const res = await fetch(`https://dummyjson.com/products/${id}`);
  return await res.json();
};