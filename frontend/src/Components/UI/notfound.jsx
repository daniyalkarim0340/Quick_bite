import React from "react";

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-900 to-black text-white">
      <div className="text-center px-6">
        <h1 className="text-7xl md:text-8xl font-bold mb-4">404</h1>
        <p className="text-xl md:text-2xl text-gray-300 mb-8">
          Oops! The page you’re looking for doesn’t exist.
        </p>
        <a
          href="/"
          className="inline-block px-6 py-3 rounded-2xl bg-white text-black font-semibold hover:bg-gray-200 transition"
        >
          Go Home
        </a>
      </div>
    </div>
  );
}
