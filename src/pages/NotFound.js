import React from "react";
import Footer from "../components/Footer";
import { Link } from "react-router-dom";

const NotFound = () => {
  return (
    <div className="flex flex-col min-h-screen bg-gray-100 dark:bg-gray-500">
      
      {/* Page Content */}
      <main className="flex-grow flex flex-col pt-[65px] items-center justify-center px-4 text-center">
        <img
          src="/notfound.jpg"
          alt="Not Found"
          className="w-48 md:w-64 mb-6 rounded-2xl"
        />

        <h1 className="text-xl md:text-4xl font-bold text-gray-800 dark:text-white mb-3">
          Oops! The plate is empty :(
        </h1>
        <p className="text-gray-600 text-sm dark:text-gray-300 mb-6">
          Oops! Either you're cooking up a recipe that we don’t have, or you've landed on the wrong page.
        </p>

        <Link
          to="/"
          className="px-6 py-[6px] bg-white dark:bg-gray-900 text-black dark:text-white font-semibold rounded-full transition-all hover:bg-gray-300 dark:hover:bg-gray-800"
        >
          Back to Home
        </Link>
      </main>

      <Footer />
    </div>
  );
};

export default NotFound;
