import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom"; // 🔥 Added useNavigate
import Footer from "../components/Footer";

const RecipeDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate(); // 🔥 useNavigate hook
  const [recipe, setRecipe] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchRecipe = async () => {
      try {
        const res = await fetch(
          `https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`
        );
        const data = await res.json();
        if (data.meals && data.meals.length > 0) {
          setRecipe(data.meals[0]);
        } else {
          setRecipe(null);
        }
        setLoading(false);
      } catch (err) {
        console.error("Error fetching recipe:", err);
        setLoading(false);
      }
    };

    fetchRecipe();
  }, [id]);

  if (loading) {
    return (
      <div className="mt-[100px] text-center text-lg dark:text-white">
        Loading...
      </div>
    );
  }

  if (!recipe) {
    return (
      <div className="mt-[100px] text-center text-lg dark:text-white">
        Recipe not found
      </div>
    );
  }

  const ingredients = [];
  for (let i = 1; i <= 20; i++) {
    const ingredient = recipe[`strIngredient${i}`];
    const measure = recipe[`strMeasure${i}`];
    if (ingredient) {
      ingredients.push(`${measure} ${ingredient}`);
    }
  }

  return (
    <div className="pt-[80px] pb-[100px] dark:bg-stone-400 bg-gray-100 md:px-14 px-4 mx-auto w-full my-auto min-h-screen">
      <div className="w-full max-w-[1400px] mx-auto space-y-5">
        <h1 className="md:text-4xl text-sky-700 dark:text-gray-100 md:mt-[22px] bg-white text-center  dark:bg-[#1e1e1e] text-xl md:font-semibold font-semibold px-4 py-[6px] cursor-pointer rounded-lg shadow-sm transition-all duration-300">
          {recipe.strMeal}
        </h1>

        <img
          src={recipe.strMealThumb}
          alt={recipe.strMeal}
          className="w-full md:w-full md:h-[500px]  object-cover rounded-lg shadow-lg mb-6"
        />

        <div className="bg-white dark:bg-[#1e1e1e] overflow-hidden rounded-lg p-6 space-y-2 text-sm md:text-xl text-gray-700 shadow-lg dark:text-gray-300 leading-relaxed md:space-y-8">
          <div>
            <span className="font-bold text-black dark:text-white">
              Category:
            </span>{" "}
            {recipe.strCategory}
          </div>
          <div>
            <span className="font-bold text-black dark:text-white">
              Area:
            </span>{" "}
            {recipe.strArea}
          </div>
          <div>
            <span className="font-bold text-black dark:text-white">
              Ingredients:
            </span>
            <ul className="list-disc list-inside mt-1">
              {ingredients.map((item, idx) => (
                <li key={idx}>{item}</li>
              ))}
            </ul>
          </div>
          <div>
            <span className="font-bold text-black dark:text-white">
              Instructions:
            </span>
            <p className="mt-1 whitespace-pre-line">{recipe.strInstructions}</p>
          </div>

          {recipe.strYoutube && (
            <div className="mt-4">
              <span className="font-bold text-black dark:text-white">
                Video:
              </span>{" "}
              <a
                href={recipe.strYoutube}
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-600 hover:underline"
              >
                Watch on YouTube
              </a>
            </div>
          )}
          <div className="pt-4 flex justify-end">
            <button
              onClick={() => navigate(-1)}
              className="px-5 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg shadow transition-all duration-300"
            >
              Go Back
            </button>
          </div>
        </div>
      </div>

      {/* Fixed Footer */}
      <div className="fixed bottom-0 left-0 w-full z-20 shadow-inner">
        <Footer />
      </div>
    </div>
  );
};

export default RecipeDetail;
