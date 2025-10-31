import React from "react";
import { Link } from "react-router-dom";
import { FaFacebook, FaInstagram, FaTwitter, FaShoppingBag } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-300 pt-12 mt-16 rounded-t-sm pb-6">
      <div className=" grid md:grid-cols-4 gap-10 px-6">

        <div>
          <div className="flex items-center gap-2 text-white text-2xl font-bold mb-4">
            <FaShoppingBag /> E-Com Cart
          </div>
          <p className="text-sm text-gray-400">
            Your trusted online shopping destination for best deals & fast delivery.
          </p>
        </div>

        <div>
          <h4 className="font-semibold text-white mb-3">Quick Links</h4>
          <ul className="space-y-2 text-sm">
            <li><Link to="/" className="hover:text-blue-400">Home</Link></li>
            <li><Link to="/products" className="hover:text-blue-400">Products</Link></li>
            <li><Link to="/cart" className="hover:text-blue-400">Cart</Link></li>
            <li><Link to="/checkout" className="hover:text-blue-400">Checkout</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-semibold text-white mb-3">Support</h4>
          <ul className="space-y-2 text-sm">
            <li><a href="#" className="hover:text-blue-400">Help Center</a></li>
            <li><a href="#" className="hover:text-blue-400">Refund Policy</a></li>
            <li><a href="#" className="hover:text-blue-400">Shipping Info</a></li>
            <li><a href="#" className="hover:text-blue-400">Terms & Conditions</a></li>
          </ul>
        </div>

        <div>
          <h4 className="font-semibold text-white mb-3">Follow Us</h4>
          <div className="flex gap-4 text-xl">
            <a href="#" className="hover:text-blue-400"><FaFacebook /></a>
            <a href="#" className="hover:text-blue-400"><FaInstagram /></a>
            <a href="#" className="hover:text-blue-400"><FaTwitter /></a>
          </div>
        </div>
      </div>
      <hr className="my-6 border-gray-700" />
      <div className="text-center text-gray-500 text-sm mt-10">
        © {new Date().getFullYear()} MyShop. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
