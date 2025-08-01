import React from "react";
import ProductCarousel from "../components/ProductCarousel";
import DiscountBanner from "../components/DiscountBanner";

const LandingPage = () => {
  const discounts = [
    {
      icon: "🔥",
      title: "Flat 50% Off on Electronics",
      description: "Limited time only!",
    },
    {
      icon: "🎉",
      title: "Buy 1 Get 1 Free on Fashion",
      description: "Hurry up!",
    },
    {
      icon: "💼",
      title: "Up to 70% Off on Accessories",
      description: "Best deals you can't miss",
    },
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-indigo-500 to-purple-600 text-white py-20 text-center">
        <h1 className="text-4xl md:text-6xl font-bold mb-4">Unbeatable Deals Await!</h1>
        <p className="text-lg md:text-2xl mb-6">Shop the best products at the lowest prices</p>
        <button className="bg-white text-indigo-600 font-semibold px-6 py-3 rounded-full hover:bg-gray-100 transition">
          Shop Now
        </button>
      </section>

      {/* Carousel of products */}
      <div className="mt-10 px-4">
        <h2 className="text-2xl font-bold mb-4">🔥 Trending Products</h2>
        <ProductCarousel />
      </div>

      {/* Discount section */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12 px-4">
        {discounts.map((deal, idx) => (
          <div
            key={idx}
            className="bg-white p-6 rounded-xl shadow-md hover:scale-105 transition"
          >
            <h3 className="text-xl font-bold">
              {deal.icon} {deal.title}
            </h3>
            <p className="text-gray-600 mt-2">{deal.description}</p>
          </div>
        ))}
      </div>

      {/* Why Shop With Us Section */}
      <section className="mt-16 px-4 text-center">
        <h2 className="text-2xl font-bold mb-6">Why Shop With Us?</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-white p-6 rounded-lg shadow">
            ✅ <strong>Fast Delivery</strong>
          </div>
          <div className="bg-white p-6 rounded-lg shadow">
            ✅ <strong>Secure Payments</strong>
          </div>
          <div className="bg-white p-6 rounded-lg shadow">
            ✅ <strong>24/7 Support</strong>
          </div>
        </div>
      </section>

      {/* Footer */}
        {/* 5. Footer */}
      <footer className="mt-20 bg-gray-800 text-white py-10">
        <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="font-bold text-lg mb-2">Quick Links</h3>
            <ul className="space-y-1 text-sm">
              <li>Home</li>
              <li>Products</li>
              <li>About</li>
              <li>Contact</li>
            </ul>
          </div>
          <div>
            <h3 className="font-bold text-lg mb-2">Follow Us</h3>
            <ul className="space-y-1 text-sm">
              <li>Instagram</li>
              <li>Facebook</li>
              <li>Twitter</li>
              <li>LinkedIn</li>
            </ul>
          </div>
          <div>
            <h3 className="font-bold text-lg mb-2">Contact</h3>
            <p className="text-sm">support@shopnow.com</p>
            <p className="text-sm mt-1">+91 9876543210</p>
          </div>
        </div>
        <p className="text-center text-sm mt-8">© 2025 ShopNow. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default LandingPage;
