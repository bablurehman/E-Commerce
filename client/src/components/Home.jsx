import React from "react";
import { Link } from "react-router-dom";
import {
  FaShippingFast,
  FaShieldAlt,
  FaCreditCard,
  FaArrowRight,
} from "react-icons/fa";
import ProductList from "./ProductList";
import Footer from "./Footer";

const Home = () => {
  const features = [
    {
      icon: <FaShippingFast className="w-8 h-8 text-blue-600" />,
      title: "Fast & Free Delivery",
      desc: "Enjoy quick and free delivery on all orders above ₹499.",
    },
    {
      icon: <FaShieldAlt className="w-8 h-8 text-blue-600" />,
      title: "100% Secure Payment",
      desc: "Your payments are protected with advanced encryption.",
    },
    {
      icon: <FaCreditCard className="w-8 h-8 text-blue-600" />,
      title: "Easy Returns Policy",
      desc: "Return or exchange products easily within 7 days.",
    },
  ];

  return (
    <>
      <div className="space-y-16">
 <section className="py-24 bg-gray-50 border-b">
  <div className="max-w-4xl mx-auto px-6 text-center">
    <h1 className="text-4xl md:text-5xl font-bold text-gray-900 leading-tight mb-6">
      Smart Shopping Starts Here
    </h1>

    <p className="text-gray-600 text-lg md:text-xl mb-10 max-w-2xl mx-auto">
      Explore quality products at the best prices — with fast delivery, trusted service,
      and a smooth shopping experience from start to finish.
    </p>

    <Link
      to="/products"
      className="inline-flex items-center gap-2 px-8 py-3 text-base font-semibold rounded-lg
      bg-blue-600 text-white hover:bg-blue-700 transition-all duration-200 shadow-sm"
    >
      Explore Products
      <FaArrowRight className="text-lg" />
    </Link>
  </div>
</section>


<section className="-mt-20">
        <ProductList />

</section>
        <section className="grid md:grid-cols-3 gap-8 bg-white rounded-3xl p-10 shadow-sm">
          {features.map((f, i) => (
            <div key={i} className="text-center">
              <div className="flex justify-center mb-3">{f.icon}</div>
              <h3 className="font-semibold text-gray-800 mb-2">{f.title}</h3>
              <p className="text-gray-600 text-sm">{f.desc}</p>
            </div>
          ))}
        </section>

        <section className="text-center py-16">
          <h2 className="text-4xl font-bold mb-4 text-gray-900 leading-tight">
            Join Thousands of Happy Shoppers 🎉
          </h2>

          <p className="text-gray-600 text-lg max-w-xl mx-auto mb-8">
            Unlock exclusive deals, early-access launches, and special
            discounts. Shop smarter, save more — start your journey with us
            today!
          </p>

          <Link
            to="/products"
            className="inline-flex items-center gap-2 px-8 py-4 bg-blue-600 text-white font-semibold rounded-full hover:bg-blue-700 transition-all duration-300 transform hover:scale-105 shadow-lg"
          >
            Start Shopping
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={2}
              stroke="currentColor"
              className="w-5 h-5"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M17.25 6.75L21 10.5m0 0l-3.75 3.75M21 10.5H3"
              />
            </svg>
          </Link>
        </section>
      </div>
      <Footer />
    </>
  );
};

export default Home;
