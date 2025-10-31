import React from "react";
import { FaPlus, FaMinus, FaTrash } from "react-icons/fa";

const CartItem = ({ item, loadingItem, onIncrease, onDecrease, onRemove }) => {
  const unitPrice = item.priceAtAdd || item.productId.price;
  const itemTotal = unitPrice * item.qty;

  return (
    <div className="flex bg-white rounded-xl shadow p-4 gap-4">
      <div className="w-24 h-24 flex-shrink-0">
        <img
          src={`http://localhost:4000${item.productId.image}`}
          alt={item.productId.name}
          className="w-full h-full object-cover rounded-lg"
        />
      </div>

      <div className="flex flex-col justify-between flex-grow">
        <div>
          <h3 className="font-semibold text-lg">{item.productId.name}</h3>
          <p className="text-sm text-gray-500">{item.productId.category}</p>
          <p className="font-semibold text-blue-600 mt-1">₹{unitPrice}</p>
        </div>

        <div className="flex items-center gap-3 mt-2">
          <button
            type="button"
            className="p-2 border rounded-lg hover:bg-gray-100 disabled:opacity-40"
            onClick={() => onDecrease(item)}
            disabled={loadingItem === item._id || item.qty <= 1}
          >
            <FaMinus size={12} />
          </button>

          <span className="px-3 font-semibold">{item.qty}</span>

          <button
            type="button"
            className="p-2 border rounded-lg hover:bg-gray-100 disabled:opacity-40"
            onClick={() => onIncrease(item)}
            disabled={loadingItem === item._id}
          >
            <FaPlus size={12} />
          </button>

          <button
            type="button"
            className="ml-auto text-red-600 hover:bg-red-50 p-2 rounded-lg"
            onClick={() => onRemove(item)}
            disabled={loadingItem === item._id}
          >
            <FaTrash />
          </button>
        </div>
      </div>

      <div className="font-bold text-gray-700">₹{itemTotal}</div>
    </div>
  );
};

export default CartItem;
