import { useState, useEffect } from "react";

const dummyCategories = [
  "Beef", "Chicken", "Vegetarian", "Dessert", "Seafood", "Vegan", "Breakfast",
];

function Header({ searchTerm, setSearchTerm, onApplyFilter, onToggleFilter }) {
  const [darkMode, setDarkMode] = useState(false);
  const [showFilters, setShowFilters] = useState(false);
  const [selectedCategories, setSelectedCategories] = useState([]);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const savedTheme = localStorage.getItem("theme");
    if (savedTheme === "dark") {
      setDarkMode(true);
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, []);

  const toggleDarkMode = () => {
    const newTheme = darkMode ? "light" : "dark";
    setDarkMode(!darkMode);
    localStorage.setItem("theme", newTheme);
    document.documentElement.classList.toggle("dark");
  };

  const handleCategoryChange = (category) => {
    setSelectedCategories((prev) =>
      prev.includes(category)
        ? prev.filter((c) => c !== category)
        : [...prev, category]
    );
  };

  const applyFilter = () => {
    onApplyFilter(selectedCategories);
    setShowFilters(false);
    onToggleFilter(false);
  };

  const resetFilter = () => {
    setSelectedCategories([]);
    onApplyFilter([]);
    setShowFilters(false);
    onToggleFilter(false);
  };

  const toggleFilters = () => {
    setShowFilters((prev) => {
      const newVal = !prev;
      onToggleFilter(newVal);
      return newVal;
    });
  };

  const toggleMobileMenu = () => {
    setMobileMenuOpen((prev) => !prev);
  };

  return (
    <>
      <header className="fixed top-0 left-0 w-full px-4 py-3 md:px-6 bg-orange-100 dark:bg-[#1e1e1e] flex justify-between items-center shadow-md z-50">
        <span className="md:text-xl dark:text-gray-100 text-sky-700 italic text-sm md:font-semibold font-medium px-2 py-[6px] bg-white dark:bg-[#838080] cursor-pointer rounded-full shadow-sm transition-all duration-300 hover:scale-105">
          Chef-Mate
        </span>

        {/* Desktop */}
        <div className="hidden md:flex items-center gap-4">
          <div className="relative w-52">
            <input
              type="text"
              placeholder="Search..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-9 pr-3 py-[7px] text-sm bg-white dark:bg-stone-400 text-black dark:text-gray-200 rounded-full border border-gray-300 dark:border-[#eb9393] focus:outline-none focus:ring-2 focus:ring-blue-400 dark:focus:ring-blue-300 transition-all"
            />
            <span className="absolute left-2 top-1/2 transform -translate-y-1/2 text-lg">🔍</span>
          </div>

          <button
            onClick={toggleFilters}
            className="w-10 h-10 flex items-center justify-center bg-white dark:bg-stone-400 text-black dark:text-gray-100 rounded-full relative"
            title="Filters"
          >
            <i className="ri-filter-line text-[20px]"></i>
            {selectedCategories.length > 0 && (
              <span className="absolute -top-[6px] -right-[6px] text-white bg-blue-500 text-[10px] font-bold rounded-full h-4 w-4 flex items-center justify-center animate-pulse">
                {selectedCategories.length}
              </span>
            )}
          </button>

          <button
            onClick={toggleDarkMode}
            className="w-10 h-10 flex items-center justify-center bg-white dark:bg-stone-400 text-xl rounded-full hover:rotate-180 transition-transform duration-300"
          >
            {darkMode ? "☀️" : "🌙"}
          </button>
        </div>

        {/* Mobile */}
        <div className="flex gap-3 md:hidden items-center justify-end w-[250px]">
          <div className="relative w-[100px]">
            <input
              type="text"
              placeholder="Search..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-8 pr-3 py-[6px] text-sm bg-white dark:bg-[#838080]  text-black dark:text-gray-200 rounded-full border border-gray-300 dark:border-black focus:outline-none focus:ring-2 focus:ring-blue-400 dark:focus:ring-blue-300 transition-all"
            />
            <span className="absolute left-2 top-1/2 transform -translate-y-1/2 text-sm">🔍</span>
          </div>

          <button
            onClick={toggleFilters}
            className="w-9 h-9 flex items-center justify-center text-lg bg-white dark:bg-[#838080]  text-black dark:text-gray-100 rounded-full relative"
            title="Filters"
          >
            <i className="ri-filter-line text-[18px] mt-[1px]"></i>
            {selectedCategories.length > 0 && (
              <span className="absolute -top-[6px] -right-[6px] text-white bg-blue-500 text-[10px] font-bold rounded-full h-4 w-4 flex items-center justify-center animate-pulse">
                {selectedCategories.length}
              </span>
            )}
          </button>

          <button
            onClick={toggleMobileMenu}
            className="w-9 h-9 flex items-center justify-center text-xl bg-white dark:bg-[#838080]  text-black dark:text-gray-100 rounded-full hover:scale-110 transition"
          >
            ☰
          </button>
        </div>
      </header>

      {/* Mobile Drawer */}
      <div
        className={`md:hidden fixed top-[65px] left-0 w-full z-40 transition-all duration-500 ease-in-out ${
          mobileMenuOpen
            ? "max-h-60 opacity-100 translate-y-0 scale-100"
            : "max-h-0 opacity-0 -translate-y-2 scale-95"
        } overflow-hidden flex flex-col gap-3 py-3 text-lg items-start px-6 bg-orange-50 dark:bg-[#2b2b2b] border-t border-gray-200 dark:border-[#555] shadow-xl rounded-b-xl`}
      >
        <button
          onClick={() => {
            toggleDarkMode();
            setMobileMenuOpen(false);
          }}
          className="flex items-center text-black dark:text-gray-100 hover:opacity-80"
        >
          {darkMode ? "☀️ Light Mode" : "🌙 Dark Mode"}
        </button>
      </div>

      {/* Filter Box */}
      {showFilters && (
        <div className="mt-[60px]   px-4 md:px-6 py-4 bg-gray-200 dark:bg-gray-500 border-t border-gray-300 dark:border-[#555] z-40 md:block transition-all duration-300">
          <div className="grid grid-cols-2 gap-3 text-sm text-black dark:text-gray-100 max-h-[20vh] overflow-y-auto pr-2">
            {dummyCategories.map((cat) => (
              <label key={cat} className="flex items-center gap-2 hover:text-blue-500 transition-all">
                <input
                  type="checkbox"
                  checked={selectedCategories.includes(cat)}
                  onChange={() => handleCategoryChange(cat)}
                  className="accent-blue-500"
                />
                {cat}
              </label>
            ))}
          </div>

          <div className="flex gap-3 mt-3">
            <button
              onClick={applyFilter}
              className="px-4 py-1 bg-blue-600 text-white text-sm rounded-full hover:bg-blue-700 hover:scale-105 transition-transform duration-300"
            >
              Apply
            </button>
            <button
              onClick={resetFilter}
              className="px-4 py-1 bg-gray-300 text-black text-sm rounded-full hover:bg-gray-400 hover:scale-105 transition-transform duration-300"
            >
              Reset
            </button>
          </div>
        </div>
      )}
    </>
  );
}

export default Header;

