import React, { useEffect, useState } from "react";
import { fetchProducts } from "../api/api";
import { FaCartPlus, FaStar } from "react-icons/fa";
import { useCart } from "../context/CartContext";

const ProductList = ({ searchTerm = "" }) => {
  const [products, setProducts] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [loading, setLoading] = useState(true);
  const { addToCartItem } = useCart();

  useEffect(() => {
    const load = async () => {
      try {
        const res = await fetchProducts();
        const data = res.data?.data || [];
        setProducts(data);
        setFiltered(data);
      } catch (err) {
        console.error("Fetch error:", err);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  useEffect(() => {
    if (!searchTerm) return setFiltered(products);
    const t = searchTerm.toLowerCase();
    setFiltered(
      products.filter(
        (p) =>
          p.name?.toLowerCase().includes(t) ||
          p.category?.toLowerCase().includes(t)
      )
    );
  }, [searchTerm, products]);

  const handleAddToCart = async (id) => {
    try {
      await addToCartItem({ productId: id, qty: 1 });
    } catch (err) {
      console.error("Cart error:", err);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-10">
      <h2 className="text-3xl font-semibold mb-8 text-gray-800 tracking-tight">
        Discover Our Products
      </h2>

      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {Array(8)
            .fill("")
            .map((_, i) => (
              <div
                key={i}
                className="bg-white p-4 rounded-xl shadow animate-pulse"
              >
                <div className="h-48 bg-gray-200 rounded-lg mb-4"></div>
                <div className="h-5 bg-gray-200 w-3/4 mb-2 rounded"></div>
                <div className="h-4 bg-gray-200 w-1/2 rounded"></div>
                <div className="h-4 bg-gray-200 w-full mt-4 rounded"></div>
              </div>
            ))}
        </div>
      ) : (
        <>
          <div className="grid gap-7 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {filtered.map((p) => (
              <div
                key={p._id}
                className="bg-white border rounded-xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden group"
              >
                <div className="h-48 bg-gray-100 overflow-hidden flex items-center justify-center">
                  {p.image ? (
                    <img
                      src={
                        p.image.startsWith("/uploads")
                          ? `http://localhost:4000${p.image}`
                          : p.image
                      }
                      alt={p.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition duration-500"
                    />
                  ) : (
                    <span className="text-gray-400 text-sm">No image</span>
                  )}
                </div>

                <div className="p-4 flex flex-col justify-between h-44">
                  <div className="mb-2">
                    <h3 className="font-semibold text-lg text-gray-800 truncate">
                      {p.name}
                    </h3>
                    <p className="text-sm text-blue-600 font-medium mb-1">
                      {p.category}
                    </p>

                    <div className="flex items-center gap-1 text-yellow-500 text-sm mb-2">
                      {Array.from({ length: 5 }, (_, i) => (
                        <FaStar
                          key={i}
                          className={
                            i < p.rating ? "opacity-100" : "opacity-30"
                          }
                        />
                      ))}
                    </div>

                    <p className="text-sm text-gray-600 line-clamp-2">
                      {p.description}
                    </p>
                  </div>

                  <div className="flex justify-between items-center">
                    <span className="text-xl font-bold text-green-600">
                      ₹{p.price}
                    </span>
                    <button
                      onClick={() => handleAddToCart(p._id)}
                      className="bg-blue-600 text-white px-3 py-1 rounded-lg flex items-center gap-2 text-sm hover:bg-blue-700 transition"
                    >
                      <FaCartPlus /> Add
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {filtered.length === 0 && (
            <p className="text-center text-gray-500 mt-10 text-lg">
              🚫 No products found matching search.
            </p>
          )}
        </>
      )}
    </div>
  );
};

export default ProductList;
