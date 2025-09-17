import { useState } from "react";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";

const Cart = ({
  cartItems,
  onIncreaseQuantity,
  onDecreaseQuantity,
  onRemoveItem,
  onClearCart,
  searchQuery,
  selectedCategory,
  sortOption,
}) => {
  const [showConfirm, setShowConfirm] = useState(false);
  const [selectedItemId, setSelectedItemId] = useState(null);
  const [showClearConfirm, setShowClearConfirm] = useState(false);
  const { t } = useTranslation();
  const navigate = useNavigate();

  // 🧠 فلترة المنتجات حسب البحث والفئة والترتيب
  const applyFilters = () => {
    let filtered = [...cartItems];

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

    return filtered;
  };

  const filteredCart = applyFilters();

  if (filteredCart.length === 0) {
    return (
      <div className="p-4 text-center text-gray-500">
        <p>{t("cartEmpty")}</p>
      </div>
    );
  }

  const handleDecrease = (item) => {
    if (item.quantity > 1) {
      onDecreaseQuantity(item.id);
    } else {
      setSelectedItemId(item.id);
      setShowConfirm(true);
    }
  };

  const confirmRemove = () => {
    onRemoveItem(selectedItemId);
    setShowConfirm(false);
    setSelectedItemId(null);
  };

  return (
    <div className="p-4">
      <h2 className="text-2xl font-bold mb-4 text-gray-800 dark:text-white">
        🛒 {t("cartTitle")}
      </h2>

      <div className="space-y-4">
        {filteredCart.map((item) => (
          <div
            key={item.id}
            className="flex items-center justify-between bg-white dark:bg-gray-800 p-4 rounded shadow"
          >
            <div className="flex items-center gap-4">
              <img
                src={item.image}
                alt={item.title}
                className="h-16 w-16 object-contain"
              />
              <div>
                <h3 className="font-semibold text-gray-800 dark:text-white">
                  {item.title}
                </h3>
                <p className="text-sm text-gray-500 dark:text-gray-300">
                  {item.category}
                </p>
              </div>
            </div>

            <div className="text-right">
              <p className="text-blue-600 dark:text-blue-400 font-bold">
                ${item.price}
              </p>
              <p className="text-sm text-gray-500 dark:text-gray-300">
                {t("quantity")}: {item.quantity}
              </p>

              <button
                onClick={() => onIncreaseQuantity(item.id)}
                className="px-2 py-1 bg-green-500 hover:bg-green-600 text-white text-xs rounded"
              >
                ➕
              </button>

              <button
                onClick={() => handleDecrease(item)}
                className="px-2 py-1 bg-red-500 hover:bg-red-600 text-white text-xs rounded"
              >
                ➖
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* تأكيد حذف عنصر */}
      {showConfirm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 transition-opacity duration-300">
          <div className="bg-white dark:bg-gray-900 p-6 rounded-xl shadow-2xl w-[90%] max-w-md animate-scaleIn">
            <div className="flex flex-col items-center text-center">
              <div className="text-red-500 dark:text-red-400 mb-4">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-12 w-12"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M13 16h-1v-4h-1m0-4h.01M12 20h.01M4 4l16 16"
                  />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gray-800 dark:text-white mb-2">
                {t("confirmDeleteTitle")}{" "}
              </h3>
              <p className="text-sm text-gray-600 dark:text-gray-300 mb-6">
                {t("confirmDeleteText")}
              </p>
              <div className="flex gap-4">
                <button
                  onClick={confirmRemove}
                  className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-md transition"
                >
                  {t("confirmDeleteYes")}{" "}
                </button>
                <button
                  onClick={() => setShowConfirm(false)}
                  className="px-4 py-2 bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-white rounded-md hover:bg-gray-300 dark:hover:bg-gray-600 transition"
                >
                  {t("cancel")}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* زر تفريغ السلة */}
      <div className="flex justify-end mb-4">
        <button
          onClick={() => setShowClearConfirm(true)}
          className="px-4 py-2 bg-yellow-500 hover:bg-yellow-600 text-white rounded-md transition"
        >
          🗑️ {t("clearCart")}
        </button>
        <button
          onClick={() => navigate("/checkout")}
          className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-md transition"
        >
          💳 {t("goToCheckout")}
        </button>
      </div>

      {/* تأكيد تفريغ السلة */}
      {showClearConfirm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 transition-opacity duration-300">
          <div className="bg-white dark:bg-gray-900 p-6 rounded-xl shadow-2xl w-[90%] max-w-md animate-scaleIn">
            <div className="flex flex-col items-center text-center">
              <div className="text-yellow-500 dark:text-yellow-400 mb-4">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-12 w-12"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M20 12H4"
                  />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gray-800 dark:text-white mb-2">
                {t("confirmClearTitle")}{" "}
              </h3>
              <p className="text-sm text-gray-600 dark:text-gray-300 mb-6">
                {t("confirmClearText")}
              </p>
              <div className="flex gap-4">
                <button
                  onClick={() => {
                    onClearCart();
                    setShowClearConfirm(false);
                  }}
                  className="px-4 py-2 bg-yellow-600 hover:bg-yellow-700 text-white rounded-md transition"
                >
                  {t("confirmClearText")}{" "}
                </button>
                <button
                  onClick={() => setShowClearConfirm(false)}
                  className="px-4 py-2 bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-white rounded-md hover:bg-gray-300 dark:hover:bg-gray-600 transition"
                >
                  {t("cancel")}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Cart;
