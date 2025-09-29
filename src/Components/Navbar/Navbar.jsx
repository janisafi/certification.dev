import React, { useState, useEffect } from "react";
import { Sun, Moon, Menu, X } from "lucide-react";
import logo from "../../assets/logo/chrome.png";

const Navbar = () => {
  const [theme, setTheme] = useState("light");
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const storedTheme = localStorage.getItem("theme");
    if (storedTheme) setTheme(storedTheme);
    else if (window.matchMedia("(prefers-color-scheme: dark)").matches)
      setTheme("dark");
  }, []);

  useEffect(() => {
    if (theme === "dark") {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }, [theme]);

  return (
    <nav className="w-full sticky top-0 z-50 bg-gradient-to-r from-gray-700 via-stone-700 to-amber-200   shadow-lg bg-opacity-90 backdrop-blur-md">
      <div className="mx-auto flex items-center justify-between px-4 md:px-6 py-3">
        {/* Logo */}
        <div className="text-xl font-bold">
          <img className="w-40 md:w-64" src={logo} alt="Logo" />
        </div>

        <ul className="hidden md:flex items-center space-x-6 font-medium text-gray-100 dark:text-gray-200">
          {[
            "Available Certificates",
            "Cast your Vote",
            "Hire Developers",
            "Blog",
          ].map((link, idx) => (
            <li key={idx}>
              <a
                href="#"
                className="p-2 text-lg md:text-xl no-underline text-white hover:text-yellow-400 dark:hover:text-blue-400 transition-colors"
              >
                {link}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-3">
          <button
            onClick={() => setTheme(theme === "light" ? "dark" : "light")}
            className="p-2 rounded-lg bg-white text-gray-800 dark:bg-gray-700 dark:text-gray-200 hover:scale-105 transition"
          >
            {theme === "light" ? <Moon size={18} /> : <Sun size={18} />}
          </button>

          <button
            className="md:hidden p-2 text-white"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      <div
        className={`md:hidden overflow-hidden transition-all duration-500 ease-in-out ${
          isOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="bg-gradient-to-r from-purple-700 via-indigo-700 to-blue-700 px-4 pb-4">
          <ul className="flex flex-col gap-4  text-white text-lg font-medium">
            {[
              "Available Certificates",
              "Cast your Vote",
              "Hire Developers",
              "Blog",
            ].map((link, idx) => (
              <li key={idx}>
                <a
                  href="#"
                  onClick={() => setIsOpen(false)}
                  className="block hover:text-yellow-400 font-bold hover:translate-x-3 no-underline transition-colors"
                >
                  {link}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
