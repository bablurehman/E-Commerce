import mongoose from "mongoose";

const cartSchema = new mongoose.Schema(
  {
    productId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Product",
      required: true,
    },

    qty: {
      type: Number,
      required: true,
      min: [1, "Quantity must be at least 1"],
      default: 1,
    },

    priceAtAdd: {
      type: Number,
      required: true,
      min: 0,
    },

    totalPrice: {
      type: Number,
      default: function () {
        return this.qty * this.priceAtAdd;
      },
    },
  },
  {
    timestamps: true,
  }
);

cartSchema.pre("save", function (next) {
  this.totalPrice = this.qty * this.priceAtAdd;
  next();
});

const Cart = mongoose.model("Cart", cartSchema);
export default Cart;
