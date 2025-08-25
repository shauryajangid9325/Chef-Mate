import React from "react";
import { Link } from "react-router-dom";

const RecipeCard = ({ recipe }) => {
  if (!recipe || !recipe.strMealThumb || !recipe.strMeal) return null;

  return (
    <Link to={`/recipe/${recipe.idMeal}`}>
      <div className="bg-white dark:bg-gray-800 rounded-xl overflow-hidden shadow-md transition hover:scale-[1.02] cursor-pointer">
        <img
          src={recipe.strMealThumb}
          alt={recipe.strMeal}
          className="w-full h-48 object-cover"
        />
        <div className="p-4 space-y-2">
          <h2 className="text-lg font-semibold text-gray-800 dark:text-white">
            {recipe.strMeal}
          </h2>
          <p className="text-sm text-gray-600 dark:text-gray-300">
            Category: {recipe.strCategory || "N/A"}
          </p>
          <p className="text-sm text-gray-600 dark:text-gray-300">
            Area: {recipe.strArea || "N/A"}
          </p>
        </div>
      </div>
    </Link>
  );
};

export default RecipeCard;



// import React from "react";
// import { Link } from "react-router-dom"; // ye import add karna h

// const RecipeCard = ({ recipe }) => {
//   if (!recipe || !recipe.strMealThumb || !recipe.strMeal) {
//     return null;
//   }

//   return (
//     <Link to={`/recipe/${recipe.idMeal}`}>
//       <div className="bg-white dark:bg-gray-800 rounded-xl overflow-hidden shadow-md transition hover:scale-[1.02] cursor-pointer">
//         <img
//           src={recipe.strMealThumb}
//           alt={recipe.strMeal}
//           className="w-full h-48 object-cover"
//         />
//         <div className="p-4 space-y-2">
//           <h2 className="text-lg font-semibold text-gray-800 dark:text-white">
//             {recipe.strMeal}
//           </h2>
//           <p className="text-sm text-gray-600 dark:text-gray-300">
//             Category: {recipe.strCategory || "N/A"}
//           </p>
//           <p className="text-sm text-gray-600 dark:text-gray-300">
//             Area: {recipe.strArea || "N/A"}
//           </p>
//         </div>
//       </div>
//     </Link>
//   );
// };

// export default RecipeCard;
