import React, { useEffect, useState, useCallback } from "react";
import { useCart } from "../context/CartContext";
import CartItem from "../components/CartItem";
import { useNavigate } from "react-router-dom";
import { FaShoppingCart } from "react-icons/fa";
import { MdRemoveShoppingCart } from "react-icons/md";

const Cart = () => {
  const navigate = useNavigate();
  const { cart, loading, changeQty, removeItem, refreshCart } = useCart();
  const [loadingItem, setLoadingItem] = useState(null);
  const taxRate = 0.1;

  useEffect(() => {
    refreshCart();
  }, [refreshCart]);

  const handleIncrease = useCallback(async (item) => {
    setLoadingItem(item._id);
    await changeQty({ productId: item.productId._id, delta: 1 });
    setLoadingItem(null);
  }, [changeQty]);

  const handleDecrease = useCallback(async (item) => {
    if (item.qty <= 1) return;
    setLoadingItem(item._id);
    await changeQty({ productId: item.productId._id, delta: -1 });
    setLoadingItem(null);
  }, [changeQty]);

  const handleRemove = useCallback(async (item) => {
    setLoadingItem(item._id);
    await removeItem(item._id);
    setLoadingItem(null);
  }, [removeItem]);

  const subtotal = cart.reduce(
    (sum, item) => sum + item.qty * (item.priceAtAdd || item.productId.price),
    0
  );

  const tax = subtotal * taxRate;
  const total = subtotal + tax;

  if (loading)
    return (
      <div className="w-full py-16 text-center text-gray-600 text-lg flex flex-col items-center gap-2">
        <FaShoppingCart className="text-4xl animate-pulse text-blue-500" />
        Loading your cart...
      </div>
    );

  return (
    <div className="max-w-6xl mx-auto px-4 md:px-6 lg:px-10 py-10">
      <h2 className="text-3xl font-bold mb-6 flex items-center gap-2 text-gray-800">
        <FaShoppingCart /> Your Cart
      </h2>

      {cart.length === 0 ? (
        <div className="text-center py-16 rounded-xl bg-gray-50 border">
          <MdRemoveShoppingCart className="text-6xl mx-auto mb-4 text-gray-400" />
          <p className="text-xl font-semibold text-gray-600 mb-2">Your cart is empty</p>
          <button
            onClick={() => navigate("/")}
            className="bg-blue-600 text-white px-5 py-2 rounded-lg font-medium hover:bg-blue-700 transition"
          >
            Continue Shopping
          </button>
        </div>
      ) : (
        <div className="grid md:grid-cols-3 gap-6">
          
          <div className="md:col-span-2 space-y-4">
            {cart.map((item) => (
              <CartItem
                key={item._id}
                item={item}
                loadingItem={loadingItem}
                onIncrease={handleIncrease}
                onDecrease={handleDecrease}
                onRemove={handleRemove}
              />
            ))}
          </div>

          <div className="bg-white shadow-lg rounded-xl p-6 sticky top-20 h-fit border">
            <h3 className="text-xl font-semibold mb-4">Order Summary</h3>

            <div className="space-y-2 text-gray-700">
              <p className="flex justify-between">
                <span>Subtotal</span>
                <span className="font-medium">₹{subtotal.toFixed(2)}</span>
              </p>
              <p className="flex justify-between">
                <span>Tax (10%)</span>
                <span className="font-medium">₹{tax.toFixed(2)}</span>
              </p>

              <hr className="my-2" />

              <p className="flex justify-between text-lg font-bold text-gray-900">
                <span>Total</span>
                <span>₹{total.toFixed(2)}</span>
              </p>
            </div>

            <button
              onClick={() => navigate("/checkout")}
              className="w-full bg-blue-600 text-white mt-5 py-3 rounded-lg font-semibold hover:bg-blue-700 transition shadow-sm"
            >
              Proceed to Checkout
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Cart;
