import { useState } from "react";

const DarkModeToggle = () => {
  const [isDark, setIsDark] = useState(() => {
    const theme = localStorage.getItem("hs_theme");
    const prefersDark = window.matchMedia(
      "(prefers-color-scheme: dark)"
    ).matches;
    return theme === "dark" || (theme === "auto" && prefersDark);
  });

  const toggleTheme = () => {
    const newTheme = isDark ? "light" : "dark";
    localStorage.setItem("hs_theme", newTheme);
    setIsDark(!isDark);
    document.documentElement.classList.toggle("dark", !isDark);
  };

  return (
    <label
      htmlFor="darkSwitch"
      className="relative inline-block w-14 h-8 cursor-pointer"
    >
      <input
        type="checkbox"
        id="darkSwitch"
        checked={isDark}
        onChange={toggleTheme}
        className="peer sr-only"
      />
      <span className="absolute inset-0 bg-gray-300 dark:bg-gray-700 rounded-full peer-checked:bg-blue-600 transition-colors"></span>
      <span className="absolute left-1 top-1 text-yellow-500 text-sm">🌞</span>
      <span className="absolute right-1 top-1 text-white text-sm">🌙</span>
      <span className="absolute top-0.5 left-0.5 w-7 h-7 bg-white rounded-full shadow-sm transition-transform duration-300 peer-checked:translate-x-6 dark:bg-neutral-400 dark:peer-checked:bg-white"></span>
    </label>
  );
};

export default DarkModeToggle;
