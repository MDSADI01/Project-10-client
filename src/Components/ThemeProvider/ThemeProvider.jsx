import React, { useEffect, useState } from 'react';
import ThemeContext from '../ThemeContext/ThemeContext';

const ThemeProvider = ({children}) => {


    const [theme, setTheme] = useState("light");

  useEffect(() => {
    const saved = localStorage.getItem("theme") || "light";
    setTheme(saved);
    document.body.setAttribute("data-theme", saved);
  }, []);

  const toggleTheme = () => {
    const newTheme = theme === "light" ? "dark" : "light";
    setTheme(newTheme);
    document.body.setAttribute("data-theme", newTheme);
    localStorage.setItem("theme", newTheme);
  };



    return (
        <ThemeContext.Provider value={{  theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
    );
};

export default ThemeProvider;