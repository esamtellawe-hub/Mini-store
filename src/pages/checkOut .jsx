import React, { useState } from "react";
import { useTranslation } from "react-i18next";

const Checkout = ({ cartItems }) => {
  const { t } = useTranslation();
  const [coupon, setCoupon] = useState("");
  const [discount, setDiscount] = useState(0);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    address: "",
  });
  const [success, setSuccess] = useState(false);
  const [couponMessage, setCouponMessage] = useState("");
  const [couponType, setCouponType] = useState("info");

  const total = cartItems.reduce((sum, item) => sum + item.price, 0);
  const finalTotal = total - discount;

  const handleCoupon = () => {
    const trimmed = coupon.trim().toUpperCase();

    if (!trimmed) {
      setCouponMessage(t("emptyCoupon"));
      setCouponType("error");
      return;
    }

    if (trimmed === "1111") {
      setDiscount(total * 0.1);
      setCouponMessage(t("validCoupon"));
      setCouponType("success");
    } else {
      setDiscount(0);
      setCouponMessage(t("invalidCoupon"));
      setCouponType("error");
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.name && formData.email && formData.address) {
      setSuccess(true); // mock success
    }
  };

  return (
    <div className="p-6 max-w-xl mx-auto bg-white dark:bg-gray-900 rounded shadow">
      <h2 className="text-2xl font-bold mb-4 text-gray-800 dark:text-white">
        {t("checkoutTitle")}
      </h2>

      {/* كوبون */}
      {/* كوبون */}
      <div className="mb-4">
        <input
          required
          type="text"
          placeholder={t("couponPlaceholder")}
          value={coupon}
          onChange={(e) => {
            setCoupon(e.target.value);
            setCouponMessage(""); // يمسح الرسالة عند التغيير
          }}
          className="border p-2 rounded w-full dark:bg-gray-800 dark:text-white dark:border-gray-700"
        />
        <button
          type="button"
          onClick={handleCoupon}
          className="mt-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded transition"
        >
          {t("applyCoupon")}
        </button>

        {/* رسالة الكوبون */}
        {couponMessage && (
          <div
            className={`mt-2 px-4 py-2 rounded text-sm transition ${
              couponType === "success"
                ? "bg-green-100 text-green-700 dark:bg-green-800 dark:text-green-200"
                : "bg-red-100 text-red-700 dark:bg-red-800 dark:text-red-200"
            }`}
          >
            {couponMessage}
          </div>
        )}
      </div>

      {/* السعر */}
      <div className="space-y-1 mb-4 text-gray-700 dark:text-gray-300">
        <p>
          {t("total")}: ${total.toFixed(2)}
        </p>
        {discount > 0 && (
          <p>
            {t("discount")}: -${discount.toFixed(2)}
          </p>
        )}
        <p className="font-bold text-gray-800 dark:text-white">
          {t("finalTotal")}: ${finalTotal.toFixed(2)}
        </p>
      </div>

      {/* نموذج الدفع */}
      <form onSubmit={handleSubmit} className="space-y-3">
        <input
          required
          type="text"
          placeholder={t("name")}
          value={formData.name}
          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          className="border p-2 rounded w-full dark:bg-gray-800 dark:text-white dark:border-gray-700"
        />
        <input
          required
          type="email"
          placeholder={t("email")}
          value={formData.email}
          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
          className="border p-2 rounded w-full dark:bg-gray-800 dark:text-white dark:border-gray-700"
        />
        <input
          required
          type="text"
          placeholder={t("address")}
          value={formData.address}
          onChange={(e) =>
            setFormData({ ...formData, address: e.target.value })
          }
          className="border p-2 rounded w-full dark:bg-gray-800 dark:text-white dark:border-gray-700"
        />
        <button
          type="submit"
          className="w-full bg-green-600 hover:bg-green-700 text-white py-2 rounded transition"
        >
          {t("submitOrder")}
        </button>
      </form>

      {/* رسالة نجاح */}
      {success && (
        <div className="mt-4 text-green-600 dark:text-green-400 font-semibold">
          {t("orderSuccess")}
        </div>
      )}
    </div>
  );
};

export default Checkout;
