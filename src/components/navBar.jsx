import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import DarkModeToggle from "./DarkModeToggle";
import { useTranslation } from "react-i18next";

const Navbar = ({
  cartCount,
  onSearchChange,
  onCategoryChange,
  onSortChange,
  categories = [],
}) => {
  const [searchTerm, setSearchTerm] = useState("");
  const { i18n, t } = useTranslation();

  // Debounce search input
  useEffect(() => {
    const timer = setTimeout(() => {
      onSearchChange(searchTerm);
    }, 300);
    return () => clearTimeout(timer);
  }, [searchTerm]);

  // Toggle language
  const changeLanguage = (lang) => {
    i18n.changeLanguage(lang);
    localStorage.setItem("lang", lang);
  };

  return (
    <nav className="flex flex-wrap items-center justify-between gap-4 px-6 py-4 shadow-md bg-white dark:bg-gray-900">
      {/* Left Icons */}
      <ul className="flex items-center gap-6 text-lg font-medium">
        <Link to="/Cart">
          <li className="relative">
            <h1 className="text-2xl font-bold text-gray-800 dark:text-white">
              🛒
            </h1>
            {cartCount > 0 && (
              <span className="absolute -top-2 -right-3 bg-red-500 text-white text-xs font-bold px-2 py-0.5 rounded-full">
                {cartCount}
              </span>
            )}
          </li>
        </Link>
        <Link to="/Favorites">
          <li>
            <h1 className="text-2xl font-bold text-gray-800 dark:text-white">
              ❤️
            </h1>
          </li>
        </Link>
      </ul>

      {/* Center Logo */}
      <Link to="/">
        <h1 className="text-2xl font-bold text-gray-800 dark:text-white">
          🛍️ MiniShop
        </h1>
      </Link>

      {/* Right Controls */}
      <div className="flex flex-wrap items-center gap-3">
        {/* Search */}
        <input
          type="text"
          placeholder={t("searchPlaceholder") || "Search..."}
          className="border p-2 rounded text-sm dark:bg-gray-800 dark:text-white"
          onChange={(e) => setSearchTerm(e.target.value)}
        />

        {/* Category Filter */}
        <select
          className="border p-2 rounded text-sm dark:bg-gray-800 dark:text-white"
          onChange={(e) => onCategoryChange(e.target.value)}
        >
          <option value="">{t("allCategories") || "All Categories"}</option>
          {categories.map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>

        {/* Sort */}
        <select
          className="border p-2 rounded text-sm dark:bg-gray-800 dark:text-white"
          onChange={(e) => onSortChange(e.target.value)}
        >
          <option value="">{t("sortBy") || "Sort by"}</option>
          <option value="price-asc">
            {t("priceLowHigh") || "Price: Low to High"}
          </option>
          <option value="price-desc">
            {t("priceHighLow") || "Price: High to Low"}
          </option>
          <option value="title-asc">{t("nameAZ") || "Name: A–Z"}</option>
          <option value="title-desc">{t("nameZA") || "Name: Z–A"}</option>
        </select>

        {/* Language Selector - Vertical */}
        <div className="flex flex-col items-start gap-1 border px-2 py-2 rounded dark:bg-gray-800 dark:text-white text-xs">
          {/* English */}
          <label className="flex items-center gap-1 cursor-pointer">
            <input
              type="radio"
              name="lang"
              value="en"
              checked={i18n.language === "en"}
              onChange={() => changeLanguage("en")}
              className="accent-blue-600 w-3 h-3"
            />
            <span className="text-xs font-medium"> EN</span>
          </label>

          {/* Arabic */}
          <label className="flex items-center gap-1 cursor-pointer">
            <input
              type="radio"
              name="lang"
              value="ar"
              checked={i18n.language === "ar"}
              onChange={() => changeLanguage("ar")}
              className="accent-blue-600 w-3 h-3"
            />
            <span className="text-xs font-medium"> AR</span>
          </label>
        </div>

        <DarkModeToggle />
      </div>
    </nav>
  );
};

export default Navbar;
