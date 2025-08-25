import React, { useState, useEffect } from "react";
import Footer from "../components/Footer";
import RecipeCard from "../components/RecipeCard";

const Home = ({ searchTerm, setSearchTerm, activeCategories, showFilters }) => {
  const [recipes, setRecipes] = useState([]);

  useEffect(() => {
    const fetchRecipes = async () => {
      try {
        const res = await fetch("https://www.themealdb.com/api/json/v1/1/search.php?s=");
        const data = await res.json();
        setRecipes(data.meals || []);
      } catch (error) {
        console.error("Error fetching recipes:", error);
      }
    };

    fetchRecipes();
  }, []);

  const filteredRecipes = recipes.filter((recipe) => {
    const matchesSearch = recipe.strMeal.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory =
      activeCategories.length === 0 ||
      activeCategories.map((cat) => cat.toLowerCase()).includes(recipe.strCategory.toLowerCase());
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="flex flex-col min-h-screen bg-gray-100 dark:bg-[#838080] md:h-full">
      <main
        className={`flex-grow transition-all duration-300 ${
          showFilters ? "pt-[20px]" : "md:pt-[80px] pt-[75px]"
        } pb-[90px]`}
      >
        {filteredRecipes.length === 0 ? (
          <div className="flex justify-center items-center h-[calc(100vh-170px)] px-4">
            <div className="text-center">
              <p className="text-xl md:text-5xl font-bold italic text-gray-600 dark:text-white mb-2 animate-pulse">
                Sorry! Dish not found 
              </p>
              <p className="text-sm text-gray-500 dark:text-gray-300">
                Try searching for something else or reset your filters.
              </p>
            </div>
          </div>
        ) : (
          <div
            className={`w-full px-4 grid gap-6 transition-all duration-300
              ${
                filteredRecipes.length <= 2
                  ? "sm:justify-center md:justify-start md:grid-cols-[repeat(auto-fit,minmax(260px,280px))]"
                  : "justify-start grid-cols-[repeat(auto-fit,minmax(240px,1fr))]"
              }`}
          >
            {filteredRecipes.map((recipe) => (
              <RecipeCard key={recipe.idMeal} recipe={recipe} />
            ))}
          </div>
        )}
      </main>

      {/* Fixed Footer */}
      <div className="fixed bottom-0 left-0 w-full z-20 shadow-inner">
        <Footer />
      </div>
    </div>
  );
};

export default Home;
