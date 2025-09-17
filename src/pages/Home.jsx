import React, { useEffect, useState } from "react";
import InfiniteScroll from "react-infinite-scroll-component";
import axios from "axios";
import { useTranslation } from "react-i18next";
const Home = ({
  addToCart,
  addToFavorites,
  favoriteItems,
  searchQuery,
  selectedCategory,
  sortOption,
}) => {
  const [hasMore, setHasMore] = useState(true);
  const [allProducts, setAllProducts] = useState([]);
  const [visibleProducts, setVisibleProducts] = useState([]);
  const [error, setError] = useState(false);
  const [loading, setLoading] = useState(true);
  const itemsPerLoad = 5;
  const { i18n, t } = useTranslation();
  const fetchProducts = async () => {
    setLoading(true);
    setError(false);
    try {
      const res = await axios("https://fakestoreapi.com/products");
      setAllProducts(res.data);
      setVisibleProducts(res.data.slice(0, itemsPerLoad));
    } catch (err) {
      setError(true);
    } finally {
      setLoading(false);
    }
  };
  const applyFilters = () => {
    let filtered = [...allProducts];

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

    // عرض أول مجموعة فقط
    setVisibleProducts(filtered.slice(0, itemsPerLoad));
    setHasMore(filtered.length > itemsPerLoad);
  };
  useEffect(() => {
    fetchProducts();
  }, []);
  useEffect(() => {
    applyFilters();
  }, [searchQuery, selectedCategory, sortOption, allProducts]);

  const fetchMoreData = () => {
    setTimeout(() => {
      let filtered = [...allProducts];

      if (searchQuery) {
        filtered = filtered.filter((p) =>
          p.title.toLowerCase().includes(searchQuery.toLowerCase())
        );
      }

      if (selectedCategory) {
        filtered = filtered.filter((p) => p.category === selectedCategory);
      }

      if (sortOption === "price-asc") {
        filtered.sort((a, b) => a.price - b.price);
      } else if (sortOption === "price-desc") {
        filtered.sort((a, b) => b.price - a.price);
      } else if (sortOption === "title-asc") {
        filtered.sort((a, b) => a.title.localeCompare(b.title));
      } else if (sortOption === "title-desc") {
        filtered.sort((a, b) => b.title.localeCompare(a.title));
      }

      const nextItems = filtered.slice(
        visibleProducts.length,
        visibleProducts.length + itemsPerLoad
      );

      setVisibleProducts((prev) => [...prev, ...nextItems]);

      if (visibleProducts.length + nextItems.length >= filtered.length) {
        setHasMore(false);
      }
    }, 300);
  };

  if (loading) {
    return (
      <div className="p-4">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {[...Array(8)].map((_, i) => (
            <div
              key={i}
              className="bg-gray-300 dark:bg-gray-700 animate-pulse h-64 rounded"
            ></div>
          ))}
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center text-red-600 mt-10">
        <p>{t("errorLoading")}</p>
      </div>
    );
  }

  return (
    <div className="p-4">
      <InfiniteScroll
        dataLength={visibleProducts.length}
        next={fetchMoreData}
        hasMore={hasMore}
        loader={
          <div className="flex justify-center items-center my-6">
            <div className="animate-spin rounded-full h-8 w-8 border-t-4 border-blue-500 border-opacity-50"></div>
            <span className="ml-3 text-blue-600 dark:text-blue-400 font-medium">
              {t("loadingMore")}
            </span>
          </div>
        }
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {visibleProducts.map((product) => (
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
                  fill={
                    favoriteItems.find((item) => item.id === product.id)
                      ? "red"
                      : "currentColor"
                  }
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
                  ${product.price}
                </p>
                <button
                  onClick={() => addToCart(product)}
                  className="mt-3 w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded"
                >
                  {t("addToCart")}
                </button>
              </div>
            </div>
          ))}
        </div>
      </InfiniteScroll>
    </div>
  );
};

export default Home;
