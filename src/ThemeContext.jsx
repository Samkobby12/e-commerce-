import React, { useState, useEffect } from "react";
import PropTypes from "prop-types";
import { ThemeContext } from "./ThemeContextConstant";



// ThemeProvider component to wrap the app and provide theme context
export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState("light");

    useEffect(() => {
    const savedTheme = localStorage.getItem("theme");
    if (savedTheme) {
      setTheme(savedTheme);
      document.documentElement.classList.toggle("dark", savedTheme === "dark");
    }
  }, []);


   // Save theme to localStorage whenever it changes / Update DOM
  useEffect(() => {
    localStorage.setItem("theme", theme);
    document.documentElement.classList.toggle("dark", theme === "dark");
  }, [theme]);



   // Toggle theme function
  const toggleTheme = () => {
  setTheme((prev) => {
    const newTheme = prev === "light" ? "dark" : "light";
    console.log("🌓 Theme toggled:", { previous: prev, new: newTheme }); 
    return newTheme;
  });
};
   return (
     <ThemeContext.Provider value={{ theme, toggleTheme }}>
       {children}
     </ThemeContext.Provider>
   );
}
// ✅ PropTypes validation
ThemeProvider.propTypes = {
  children: PropTypes.node.isRequired,
};
