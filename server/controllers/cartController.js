import Cart from "../models/cartModel.js";
import Product from "../models/productModel.js";

export const addToCart = async (req, res) => {
  try {
    const { productId, qty } = req.body;

    const product = await Product.findById(productId);
    if (!product) return res.status(404).json({ message: "Product not found" });

    const existingItem = await Cart.findOne({ productId });

    if (existingItem) {
      existingItem.qty += qty;

      if (existingItem.qty <= 0) {
        await Cart.findByIdAndDelete(existingItem._id);
        return res.json({
          success: true,
          message: "Item removed from cart",
        });
      }

      await existingItem.save();

      const updatedItem = await Cart.findById(existingItem._id).populate(
        "productId"
      );

      return res.json({
        success: true,
        message: "Cart updated successfully",
        data: updatedItem,
      });
    }

    const cartItem = await Cart.create({
      productId,
      qty,
      priceAtAdd: product.price,
    });

    const updated = await Cart.findById(cartItem._id).populate("productId");

    res.status(201).json({
      success: true,
      message: "Product added to cart successfully",
      data: updated,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const getCartItems = async (req, res) => {
  try {
    const items = await Cart.find().populate("productId");

    const total = items.reduce((sum, item) => {
      const price = item.priceAtAdd || (item.productId?.price ?? 0);
      return sum + item.qty * price;
    }, 0);

    res.json({
      success: true,
      message: "Cart items retrieved successfully",
      data: items,
      total,
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

export const removeCartItem = async (req, res) => {
  try {
    const removed = await Cart.findByIdAndDelete(req.params.id);
    if (!removed)
      return res
        .status(404)
        .json({ success: false, message: "Item not found" });
    res.json({ success: true, message: "Item removed successfully" });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

export const checkout = async (req, res) => {
  try {
    const items = await Cart.find();
    const total = items.reduce((sum, i) => sum + i.totalPrice, 0);

    await Cart.deleteMany();
    res.json({
      success: true,
      message: "Checkout successful",
      total,
      timestamp: new Date(),
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

export const updateCartItem = async (req, res) => {
  try {
    const { qty } = req.body;
    const item = await Cart.findById(req.params.id);
    if (!item)
      return res
        .status(404)
        .json({ success: false, message: "Cart item not found" });

    item.qty = qty;
    await item.save();
    const updated =
      (await item.populate("productId").execPopulate?.()) ||
      (await Cart.findById(item._id).populate("productId"));
    res.json({ success: true, message: "Cart item updated", data: updated });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};
