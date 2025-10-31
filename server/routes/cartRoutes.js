import express from "express";
import {
  addToCart,
  getCartItems,
  removeCartItem,
  checkout,
  updateCartItem,
} from "../controllers/cartController.js";

const router = express.Router();

router.post("/", addToCart);
router.get("/", getCartItems);
router.delete("/:id", removeCartItem);
router.post("/checkout", checkout);
router.put("/:id", updateCartItem);

export default router;
