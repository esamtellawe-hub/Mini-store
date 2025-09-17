import "./index.css";
import { useState, useEffect } from "react";
import Navbar from "./components/navBar";
import Home from "./pages/Home";
import axios from "axios";
import { Route, Routes } from "react-router-dom";
import Cart from "./pages/Cart";
import Favorites from "./pages/Favorites";
import NotFound from "./pages/NotFound";
import { useTranslation } from "react-i18next";
import Checkout from "./pages/checkOut ";
function App() {
  const { i18n, t } = useTranslation();

  useEffect(() => {
    document.documentElement.lang = i18n.language;
    document.documentElement.dir = i18n.language === "ar" ? "rtl" : "ltr";
  }, [i18n.language]);

  const [isDark, setIsDark] = useState(() => {
    const saved = localStorage.getItem("theme");
    return saved === "dark";
  });

  const [cartItems, setCartItems] = useState(() => {
    const saved = localStorage.getItem("cart");
    return saved ? JSON.parse(saved) : [];
  });

  const [favoriteItems, setFavoriteItems] = useState(() => {
    const saved = localStorage.getItem("favorites");
    return saved ? JSON.parse(saved) : [];
  });

  const [searchQuery, setSearchQuery] = useState(
    () => localStorage.getItem("searchQuery") || ""
  );
  const [selectedCategory, setSelectedCategory] = useState(
    () => localStorage.getItem("selectedCategory") || ""
  );
  const [sortOption, setSortOption] = useState(
    () => localStorage.getItem("sortOption") || ""
  );

  const [categories, setCategories] = useState([]);
  const addToCart = (product) => {
    setCartItems((prevItems) => {
      const exists = prevItems.find((item) => item.id === product.id);
      if (exists) {
        return prevItems.map((item) =>
          item.id === product.id
            ? {
                ...item,
                quantity: item.quantity + 1,
                price: item.originalPrice * (item.quantity + 1),
              }
            : item
        );
      } else {
        return [
          ...prevItems,
          {
            ...product,
            quantity: 1, //
            originalPrice: product.price,
            price: product.price,
          },
        ];
      }
    });
  };
  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const res = await axios("https://fakestoreapi.com/products/categories");
        setCategories(res.data);
      } catch (err) {
        console.error("خطأ في تحميل الفئات");
      }
    };
    fetchCategories();
  }, []);
  const addToFavorites = (product) => {
    setFavoriteItems((prevItems) => {
      const exists = prevItems.find((item) => item.id === product.id);
      if (exists) {
        return prevItems.filter((item) => item.id !== product.id); // إزالة
      } else {
        return [...prevItems, product]; // إضافة
      }
    });
  };

  const increaseQuantity = (id) => {
    setCartItems((prev) =>
      prev.map((item) =>
        item.id === id
          ? {
              ...item,
              quantity: item.quantity + 1,
              price: item.originalPrice * (item.quantity + 1),
            }
          : item
      )
    );
  };

  const decreaseQuantity = (id) => {
    setCartItems((prev) =>
      prev.map((item) =>
        item.id === id && item.quantity > 1
          ? {
              ...item,
              quantity: item.quantity - 1,
              price: item.originalPrice * (item.quantity - 1),
            }
          : item
      )
    );
  };
  const removeFromCart = (id) => {
    setCartItems((prev) => prev.filter((item) => item.id !== id));
  };
  const clearCart = () => {
    setCartItems([]);
    localStorage.removeItem("cart");
  };
  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cartItems));
  }, [cartItems]);
  useEffect(() => {
    localStorage.setItem("favorites", JSON.stringify(favoriteItems));
  }, [favoriteItems]);
  useEffect(() => {
    const savedTheme = localStorage.getItem("theme");
    if (savedTheme === "dark") setIsDark(true);
  }, []);
  useEffect(() => {
    localStorage.setItem("theme", isDark ? "dark" : "light");
  }, [isDark]);
  useEffect(() => {
    const savedSearch = localStorage.getItem("searchQuery");
    const savedCategory = localStorage.getItem("selectedCategory");
    const savedSort = localStorage.getItem("sortOption");

    if (savedSearch) setSearchQuery(savedSearch);
    if (savedCategory) setSelectedCategory(savedCategory);
    if (savedSort) setSortOption(savedSort);
  }, []);
  useEffect(() => {
    localStorage.setItem("searchQuery", searchQuery);
  }, [searchQuery]);

  useEffect(() => {
    localStorage.setItem("selectedCategory", selectedCategory);
  }, [selectedCategory]);

  useEffect(() => {
    localStorage.setItem("sortOption", sortOption);
  }, [sortOption]);

  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-900 transition-colors duration-300">
      <Navbar
        cartCount={cartItems.reduce((sum, item) => sum + item.quantity, 0)}
        isDark={isDark}
        toggleDarkMode={() => setIsDark(!isDark)}
        categories={categories}
        onSearchChange={setSearchQuery}
        onCategoryChange={setSelectedCategory}
        onSortChange={setSortOption}
      />
      <Routes>
        <Route
          path="/"
          element={
            <Home
              isDark={isDark}
              addToCart={addToCart}
              addToFavorites={addToFavorites}
              favoriteItems={favoriteItems}
              searchQuery={searchQuery}
              selectedCategory={selectedCategory}
              sortOption={sortOption}
            />
          }
        />
        <Route
          path="/cart"
          element={
            <Cart
              cartItems={cartItems}
              onIncreaseQuantity={increaseQuantity}
              onDecreaseQuantity={decreaseQuantity}
              onRemoveItem={removeFromCart}
              onClearCart={clearCart}
              searchQuery={searchQuery}
              selectedCategory={selectedCategory}
              sortOption={sortOption}
            />
          }
        />
        <Route
          path="/favorites"
          element={
            <Favorites
              addToFavorites={addToFavorites}
              favoriteItems={favoriteItems}
              searchQuery={searchQuery}
              selectedCategory={selectedCategory}
              sortOption={sortOption}
            />
          }
        />
        <Route path="/checkout" element={<Checkout cartItems={cartItems} />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </div>
  );
}

export default App;
