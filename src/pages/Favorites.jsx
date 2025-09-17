import React from "react";
import { useTranslation } from "react-i18next";

const Favorites = ({
  favoriteItems,
  addToFavorites,
  searchQuery,
  selectedCategory,
  sortOption,
}) => {
  const { t } = useTranslation();

  // 🧠 فلترة المنتجات حسب البحث والفئة والترتيب
  const applyFilters = () => {
    let filtered = [...favoriteItems];

    // 🔍 Search
    if (searchQuery) {
      filtered = filtered.filter((p) =>
        p.title.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    // 🧃 Category
    if (selectedCategory) {
      filtered = filtered.filter((p) => p.category === selectedCategory);
    }

    // ↕️ Sort
    if (sortOption === "price-asc") {
      filtered.sort((a, b) => a.price - b.price);
    } else if (sortOption === "price-desc") {
      filtered.sort((a, b) => b.price - a.price);
    } else if (sortOption === "title-asc") {
      filtered.sort((a, b) => a.title.localeCompare(b.title));
    } else if (sortOption === "title-desc") {
      filtered.sort((a, b) => b.title.localeCompare(a.title));
    }

    return filtered;
  };

  const filteredFavorites = applyFilters();

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-6 text-gray-800 dark:text-white">
        {t("favoritesTitle")} ❤️
      </h2>

      {filteredFavorites.length === 0 ? (
        <p className="text-gray-500 dark:text-gray-300">
          {t("favoritesEmpty")}
        </p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {filteredFavorites.map((product) => (
            <div
              key={product.id}
              className="bg-white dark:bg-gray-800 rounded-lg shadow hover:shadow-lg transition duration-300 relative"
            >
              <img
                src={product.image}
                alt={product.title}
                className="h-48 w-full object-contain p-4"
              />

              {/* زر القلب */}
              <button
                onClick={() => addToFavorites(product)}
                className="absolute top-2 right-2 p-2 rounded-full hover:scale-110 transition"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="red"
                  className="w-6 h-6 text-gray-600 dark:text-white"
                >
                  <path d="m11.645 20.91-.007-.003-.022-.012a15.247 15.247 0 0 1-.383-.218 25.18 25.18 0 0 1-4.244-3.17C4.688 15.36 2.25 12.174 2.25 8.25 2.25 5.322 4.714 3 7.688 3A5.5 5.5 0 0 1 12 5.052 5.5 5.5 0 0 1 16.313 3c2.973 0 5.437 2.322 5.437 5.25 0 3.925-2.438 7.111-4.739 9.256a25.175 25.175 0 0 1-4.244 3.17 15.247 15.247 0 0 1-.383.219l-.022.012-.007.004-.003.001a.752.752 0 0 1-.704 0l-.003-.001Z" />
                </svg>
              </button>

              <div className="px-4 pb-4">
                <h2 className="text-lg font-semibold text-gray-800 dark:text-white truncate">
                  {product.title}
                </h2>
                <p className="text-sm text-gray-500 dark:text-gray-300">
                  {product.category}
                </p>
                <p className="text-xl font-bold text-blue-600 dark:text-blue-400">
                  {product.price}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Favorites;
