// pages/NotFound.jsx
const NotFound = () => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center text-center p-6">
      <h1 className="text-4xl font-bold text-red-600 dark:text-red-400 mb-4">
        404 - الصفحة غير موجودة
      </h1>
      <p className="text-gray-700 dark:text-gray-300 mb-6">
        يبدو أنك وصلت إلى رابط غير صحيح أو الصفحة تم حذفها.
      </p>
      <a
        href="/"
        className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded transition"
      >
        العودة إلى الصفحة الرئيسية
      </a>
    </div>
  );
};

export default NotFound;
