import React, { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import {
  FaShoppingCart,
  FaHome,
  FaBoxOpen,
  FaPlusCircle,
  FaStore,
} from "react-icons/fa";
import { useCart } from "../context/CartContext";

const Navbar = ({ onSearch }) => {
  const [search, setSearch] = useState("");
  const navigate = useNavigate();
  const { cartCount } = useCart();

  const handleSearch = (e) => {
    e.preventDefault();
    if (onSearch) onSearch(search);
    navigate("/products");
  };

  const navLinks = [
    { name: "Home", path: "/", icon: <FaHome /> },
    { name: "Products", path: "/products", icon: <FaStore /> },
    { name: "Cart", path: "/cart", icon: <FaShoppingCart />, badge: true },
    { name: "Checkout", path: "/checkout", icon: <FaBoxOpen /> },
  ];

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50 border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-6 py-3 flex justify-between items-center flex-wrap gap-3">
        <Link
          to="/"
          className="text-2xl font-bold text-blue-700 flex items-center gap-2 hover:opacity-80 transition"
        >
          🛍 E-Com Cart
        </Link>

        <form
          onSubmit={handleSearch}
          className="flex items-center border border-gray-300 rounded-lg w-full md:w-1/3 overflow-hidden focus-within:border-blue-500 transition"
        >
          <input
            type="text"
            placeholder="Search products..."
            className="px-3 py-2 w-full focus:outline-none text-sm"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <button className="bg-blue-600 text-white px-4 py-2 hover:bg-blue-700 transition">
            Search
          </button>
        </form>

        <div className="flex items-center gap-6">
          {navLinks.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              className={({ isActive }) =>
                `relative flex items-center gap-1 text-sm font-medium transition hover:text-blue-600 ${
                  isActive ? "text-blue-700 font-semibold" : "text-gray-700"
                }`
              }
            >
              {link.icon} {link.name}
              {link.badge && cartCount > 0 && (
                <span className="absolute -top-2 -right-3 bg-red-600 text-white text-[10px] rounded-full px-1.5 py-0.5 font-semibold shadow">
                  {cartCount}
                </span>
              )}
            </NavLink>
          ))}

          <Link
            to="/add-product"
            className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-full flex items-center gap-2 shadow-sm transition text-sm font-medium"
          >
            <FaPlusCircle className="text-sm" /> Add Product
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
