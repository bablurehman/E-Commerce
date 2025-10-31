import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:4000/api",
});

// PRODUCTS
export const fetchProducts = (search = "") =>
  API.get(`/products${search ? `?search=${search}` : ""}`);

export const createProduct = (formData) =>
  API.post("/products", formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });

// CART
export const addToCart = (arg1, arg2 = 1) => {
  if (typeof arg1 === "object" && arg1 !== null && arg1.productId) {
    const { productId, qty = 1 } = arg1;
    return API.post("/cart", { productId, qty });
  }
  return API.post("/cart", { productId: arg1, qty: arg2 });
};

export const getCart = () => API.get("/cart");
export const removeCartItem = (id) => API.delete(`/cart/${id}`);

// CHECKOUT
export const checkout = (data) => API.post("/cart/checkout", data);
