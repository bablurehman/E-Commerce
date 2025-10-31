// src/components/Checkout.jsx
import React, { useState, useEffect } from "react";
import { FaUser, FaEnvelope, FaCreditCard } from "react-icons/fa";
import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { checkout } from "../api/api";

const Checkout = () => {
  const { cart, refreshCart } = useCart();
  const [form, setForm] = useState({ name: "", email: "" });
  const [receipt, setReceipt] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    refreshCart();
  }, []);

  const subtotal = cart.reduce(
    (sum, item) => sum + item.qty * (item.priceAtAdd || item.productId.price),
    0
  );
  const tax = subtotal * 0.1;
  const total = subtotal + tax;

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleCheckout = async () => {
    if (!form.name.trim() || !form.email.trim()) {
      return alert("Please fill all fields!");
    }

    const emailRegex = /\S+@\S+\.\S+/;
    if (!emailRegex.test(form.email)) {
      return alert("Please enter a valid email!");
    }

    if (total === 0) return alert("Your cart is empty!");

    const res = await checkout({ ...form, total });
    setReceipt(res.data);

    setForm({ name: "", email: "" });

    setTimeout(() => navigate("/"), 2000);
  };

  const isFormValid = form.name && form.email;

  return (
    <div className="max-w-xl mx-auto py-10 px-4">
      <h2 className="text-2xl font-semibold mb-6 text-center">Checkout</h2>

      <div className="bg-white p-6 rounded-xl shadow space-y-4">
        {[
          { icon: <FaUser />, name: "name", placeholder: "Full Name" },
          { icon: <FaEnvelope />, name: "email", placeholder: "Email" },
        ].map((f) => (
          <div
            key={f.name}
            className="flex items-center border rounded-lg px-3"
          >
            <span className="text-gray-500 mr-3">{f.icon}</span>
            <input
              name={f.name}
              value={form[f.name]}
              placeholder={f.placeholder}
              onChange={handleChange}
              className="w-full py-2 outline-none"
              required
            />
          </div>
        ))}

        <p className="text-lg font-medium">
          Order Total: <span className="font-bold">₹{total.toFixed(2)}</span>
        </p>

        <button
          onClick={handleCheckout}
          disabled={!isFormValid}
          className={`w-full py-3 rounded-lg flex justify-center gap-2 text-white 
            ${
              isFormValid
                ? "bg-blue-600 hover:bg-blue-700"
                : "bg-gray-400 cursor-not-allowed"
            }
          `}
        >
          <FaCreditCard /> Pay & Place Order
        </button>

        <p className="text-center text-sm text-gray-500">🔒 Safe & Secure</p>

        <Link className="text-blue-600 text-center block" to="/cart">
          View Cart
        </Link>
      </div>

      {receipt && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center">
          <div className="bg-white p-6 rounded-lg shadow text-center">
            <h3 className="text-xl font-semibold">✅ Order Placed!</h3>
            <p>Total: ₹{receipt.total}</p>
            <button
              className="bg-blue-600 text-white px-5 py-2 rounded mt-4"
              onClick={() => setReceipt(null)}
            >
              Continue Shopping
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Checkout;
