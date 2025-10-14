import React from "react";
import { Link } from "react-router-dom";

const About = () => {
  return (
    <main className="min-h-screen bg-gray-50 py-12 px-6">
      <div className="max-w-5xl mx-auto bg-white shadow-lg rounded-2xl p-8">
        <h1 className="text-4xl font-bold text-gray-800 mb-6 text-center">
          About <span className="text-blue-600">GoalConnect</span> Shop
        </h1>
        <p className="text-gray-700 text-lg leading-relaxed mb-6 text-center">
          Welcome to <span className="font-semibold text-blue-600">GoalConnect Shop</span> — 
          your trusted destination for quality products at great prices. 
          We bring together innovation, reliability, and style to make online shopping 
          smooth, secure, and enjoyable.
        </p>

        <div className="grid md:grid-cols-2 gap-10 mt-10">
          <div>
            <h2 className="text-2xl font-semibold text-gray-800 mb-3">Our Mission</h2>
            <p className="text-gray-600 leading-relaxed">
              Our mission is simple — to connect customers with products they love. 
              We’re passionate about offering a wide range of items that blend quality, 
              affordability, and modern design. 
              Every product we list is chosen with care, ensuring satisfaction and trust.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-semibold text-gray-800 mb-3">Why Shop With Us?</h2>
            <ul className="list-disc list-inside text-gray-600 space-y-2">
              <li>✅ Fast and reliable delivery</li>
              <li>✅ Secure payment options</li>
              <li>✅ 24/7 customer support</li>
              <li>✅ High-quality, curated products</li>
            </ul>
          </div>
        </div>

        <div className="mt-10 text-center">
          <p className="text-gray-700 text-lg">
            At <span className="font-semibold text-blue-600">GoalConnect Shop</span>, 
            we don’t just sell products — we create shopping experiences that connect 
            people to what truly matters.
          </p>
           <p className="text-gray-700 text-lg">
            Ready to explore more?{" "}
            <Link
              to="/"
              className="text-blue-600 font-semibold hover:underline"
            >
              Go back to Home
            </Link>
            .
          </p>
        </div>
      </div>
    </main>
  );
};

export default About;
