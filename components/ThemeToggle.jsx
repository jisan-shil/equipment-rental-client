"use client";

import { FaMoon, FaSun } from "react-icons/fa";

export default function ThemeToggle() {
  const toggle = () => {
    const html = document.documentElement;
    const next = html.getAttribute("data-theme") === "geardark" ? "gearlight" : "geardark";
    html.setAttribute("data-theme", next);
    localStorage.setItem("theme", next);
  };

  return (
    <button onClick={toggle} className="btn btn-ghost btn-circle" aria-label="Toggle theme">
      <FaSun className="theme-icon-sun" />
      <FaMoon className="theme-icon-moon" />
    </button>
  );
}