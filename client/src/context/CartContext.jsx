import React, {
  createContext,
  useContext,
  useEffect,
  useState,
  useCallback,
} from "react";
import * as api from "../api/api";

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState([]);
  const [loading, setLoading] = useState(false);

  const refreshCart = useCallback(async () => {
    try {
      const res = await api.getCart();
      setCart(res?.data?.data || []);
    } catch (err) {
      console.error("refreshCart error:", err);
    }
  }, []);

  useEffect(() => {
    refreshCart();

    const onStorage = (e) => {
      if (e.key === "cart-updated") {
        refreshCart();
      }
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, [refreshCart]);

  const notifyTabs = () => {
    localStorage.setItem("cart-updated", Date.now().toString());
  };

  const addToCartItem = async ({ productId, qty = 1 }) => {
    try {
      await api.addToCart({ productId, qty });
      await refreshCart();
      notifyTabs();
    } catch (err) {
      console.error("addToCartItem error:", err);
      throw err;
    }
  };

  const changeQty = async ({ productId, delta }) => {
    try {
      setCart((prev) =>
        prev
          .map((item) =>
            item.productId._id === productId
              ? { ...item, qty: item.qty + delta }
              : item
          )
          .filter((item) => item.qty > 0)
      );

      await api.addToCart({ productId, qty: delta });
      await refreshCart();
      notifyTabs();
    } catch (err) {
      console.error("changeQty error:", err);
      throw err;
    }
  };

  const removeItem = async (cartItemId) => {
    try {
      setCart((prev) => prev.filter((i) => i._id !== cartItemId));
      await api.removeCartItem(cartItemId);
      await refreshCart();
      notifyTabs();
    } catch (err) {
      console.error("removeItem error:", err);
      throw err;
    }
  };

  return (
    <CartContext.Provider
      value={{
        cart,
        loading,
        cartCount: cart.length,
        refreshCart,
        addToCartItem,
        changeQty,
        removeItem,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);
