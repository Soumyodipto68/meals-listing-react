import React, { useEffect, useState } from "react";
import axios from "axios";

const MealsListing = () => {
  const [meals, setMeals] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedMeal, setSelectedMeal] = useState(null);

  useEffect(() => {
    axios
      .get("https://api.freeapi.app/api/v1/public/meals?page=1&limit=10")
      .then((response) => {
        const mealData = Array.isArray(response.data.data?.data)
          ? response.data.data.data
          : [];
        setMeals(mealData);
        setLoading(false);
      })
      .catch((error) => {
        console.error("Error fetching meals:", error);
        setLoading(false);
      });
  }, []);

  // ESC key close
  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === "Escape") setSelectedMeal(null);
    };
    window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, []);

  if (loading) {
    return (
      <div className="h-screen flex items-center justify-center text-lg text-gray-400 bg-[#0f172a]">
        Loading meals...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0f172a] text-gray-200 p-6">
      
      {/* HEADER */}
      <h1 className="text-4xl font-bold text-center mb-10 tracking-tight text-white">
        Explore Meals
      </h1>

      {/* GRID */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
        {meals.map((meal) => (
          <div
            key={meal.idMeal}
            className="bg-[#1e293b] border border-gray-700 rounded-2xl shadow-lg hover:shadow-2xl hover:-translate-y-1 transition duration-300 overflow-hidden group"
          >
            {/* IMAGE */}
            <div className="overflow-hidden">
              <img
                src={meal.strMealThumb}
                alt={meal.strMeal}
                className="w-full h-48 object-cover group-hover:scale-110 transition duration-300"
              />
            </div>

            {/* CONTENT */}
            <div className="p-4">
              <h2 className="text-lg font-semibold text-white truncate">
                {meal.strMeal}
              </h2>

              <p className="text-sm text-gray-400 mt-1">
                {meal.strCategory}
              </p>

              <p className="text-sm text-gray-500 mb-4">
                {meal.strArea}
              </p>

              <button
                onClick={() => setSelectedMeal(meal)}
                className="w-full py-2 cursor-pointer rounded-lg bg-gradient-to-r from-green-400 to-green-600 text-white font-medium hover:opacity-90 transition"
              >
                View Recipe
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* MODAL */}
      {selectedMeal && (
        <div
          className="fixed inset-0 bg-black/70 backdrop-blur-sm flex justify-center items-center z-50"
          onClick={() => setSelectedMeal(null)}
        >
          <div
            className="bg-[#1e293b] text-gray-200 rounded-2xl w-[95%] md:w-[650px] max-h-[85vh] overflow-y-auto shadow-2xl relative"
            onClick={(e) => e.stopPropagation()}
          >
            {/* IMAGE */}
            <img
              src={selectedMeal.strMealThumb}
              alt={selectedMeal.strMeal}
              className="w-full h-64 object-cover rounded-t-2xl"
            />

            {/* CLOSE */}
            <button
              className="absolute top-3 right-4 text-white text-2xl font-bold"
              onClick={() => setSelectedMeal(null)}
            >
              ✕
            </button>

            {/* CONTENT */}
            <div className="p-6">
              <h2 className="text-2xl font-bold mb-2 text-white">
                {selectedMeal.strMeal}
              </h2>

              <p className="text-gray-400 text-sm mb-4">
                {selectedMeal.strCategory} • {selectedMeal.strArea}
              </p>

              <h3 className="font-semibold mb-2 text-lg text-white">
                Instructions
              </h3>

              <p className="text-gray-300 text-sm leading-relaxed whitespace-pre-line">
                {selectedMeal.strInstructions}
              </p>

              {selectedMeal.strYoutube && (
                <a
                  href={selectedMeal.strYoutube}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block mt-4 px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition"
                >
                  ▶ Watch Video
                </a>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default MealsListing;