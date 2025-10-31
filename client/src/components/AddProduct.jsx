import React, { useState } from "react";
import { createProduct } from "../api/api";
import { FaImage, FaSpinner } from "react-icons/fa";

const AddProduct = () => {
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    price: "",
    image: null,
    category: "",
    stock: "",
    rating: "",
  });

  const [preview, setPreview] = useState(null);
  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState("");

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleImage = (e) => {
    const file = e.target.files[0];
    setFormData({ ...formData, image: file });
    setPreview(URL.createObjectURL(file));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    const data = new FormData();
    Object.keys(formData).forEach((key) => data.append(key, formData[key]));

    try {
      await createProduct(data);
      setMsg("✅ Product Added Successfully!");

      setFormData({
        name: "",
        description: "",
        price: "",
        image: null,
        category: "",
        stock: "",
        rating: "",
      });

      setPreview(null);
    } catch {
      setMsg("❌ Error adding product!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto bg-white p-8 rounded-xl shadow-lg mt-10">
      <h2 className="text-2xl font-bold mb-6 text-gray-800">Add Product</h2>

      {msg && (
        <div className="mb-4 text-center font-medium text-green-600">{msg}</div>
      )}

      <form onSubmit={handleSubmit} className="space-y-5">
        <div className="relative">
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleInputChange}
            className="peer w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition outline-none"
            required
          />
          <label className="absolute text-sm text-gray-500 bg-white px-1 left-3 -top-2 peer-focus:text-blue-600">
            Product Name
          </label>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {["price", "category", "stock", "rating"].map((field, i) => (
            <div className="relative" key={i}>
              <input
                type={
                  ["price", "stock", "rating"].includes(field)
                    ? "number"
                    : "text"
                }
                name={field}
                value={formData[field]}
                onChange={handleInputChange}
                className="peer w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition outline-none"
                required
              />
              <label className="absolute text-sm text-gray-500 bg-white px-1 left-3 -top-2 peer-focus:text-blue-600">
                {field.charAt(0).toUpperCase() + field.slice(1)}
              </label>
            </div>
          ))}
        </div>

        <div className="relative">
          <textarea
            name="description"
            rows="4"
            value={formData.description}
            onChange={handleInputChange}
            className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
            required
          ></textarea>
          <label className="absolute text-sm text-gray-500 bg-white px-1 left-3 -top-2">
            Description
          </label>
        </div>

        <label className="border border-dashed rounded-xl p-6 h-40 flex flex-col items-center justify-center cursor-pointer hover:border-blue-500 transition relative overflow-hidden">
          {!preview && (
            <>
              <FaImage className="text-4xl text-gray-500" />
              <p className="text-gray-600 font-medium mt-2">
                Upload Product Image
              </p>
            </>
          )}

          {preview && (
            <img
              src={preview}
              alt="Preview"
              className="absolute inset-0 w-50 h-full mx-auto object-cover rounded-xl"
            />
          )}

          <input type="file" className="hidden" onChange={handleImage} />
        </label>

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-xl font-semibold flex items-center justify-center gap-2 transition"
        >
          {loading && <FaSpinner className="animate-spin" />}
          {loading ? "Processing..." : "Add Product"}
        </button>
      </form>
    </div>
  );
};

export default AddProduct;
