import React from "react";

const Footer = () => {
  return (
    <footer className="bg-orange-100 h-[75px] dark:bg-gray-800 text-gray-600 dark:text-gray-300 py-[18px] md:py-0 shadow-inner border-t border-gray-200 dark:border-gray-700">
      <div className="h-full max-w-7xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center md:gap-4">
        <p className="text-xs space-x-2 italic md:text-sm md:font-bold text-center md:text-left">
          <span className="font-semibold md:font-bold text-blue-600 dark:text-white">
            © {new Date().getFullYear()}
          </span>
          <span className="font-semibold md:font-extrabold text-blue-950 dark:text-gray-400">
            Chef-Mate
          </span>
          <span className="font-semibold md:font-bold text-blue-600 dark:text-white">
            All rights reserved.
          </span>
        </p>
        <div className="flex gap-4 md:font-bold text-blue-600 dark:text-white text-xs md:text-sm">
          <a href="#" className="hover:underline">Privacy</a>
          <a href="#" className="hover:underline">Terms</a>
          <a href="#" className="hover:underline">Contact</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
