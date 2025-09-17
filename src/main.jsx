import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import { BrowserRouter } from "react-router-dom";
import "./i18n";
const theme = localStorage.getItem("hs_theme");
const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
const isDarkOrAuto = theme === "dark" || (theme === "auto" && prefersDark);

if (isDarkOrAuto) {
  document.documentElement.classList.add("dark");
} else {
  document.documentElement.classList.remove("dark");
}

ReactDOM.createRoot(document.getElementById("root")).render(
  <BrowserRouter>
    <App />
  </BrowserRouter>
);
