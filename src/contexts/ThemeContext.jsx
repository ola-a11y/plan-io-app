import { createContext, useState, useContext, useCallback, useEffect, useMemo } from "react";

const ThemeContext = createContext(undefined);
const THEME_STORAGE_KEY = "todo-theme"; 

export const ThemeProvider = ({ children }) => {

  const [theme, setTheme] = useState(() => {
    const savedTheme = localStorage.getItem(THEME_STORAGE_KEY);
    return savedTheme || "light"; 
  });

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === "light" ? "dark" : "light"));
  }, []);
  
  useEffect(() => {

    document.body.classList.remove("light", "dark");
    document.body.classList.add(theme);
    
    localStorage.setItem(THEME_STORAGE_KEY, theme);
    
    document.body.setAttribute("data-theme", theme === "dark" ? "dark" : "light");

  }, [theme]); 

  
const value = useMemo(() => ({
    theme,
    toggleTheme
  }), [theme, toggleTheme]);
  return (
    <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
  );
};

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error("useTheme must be used within a ThemeProvider");
  }
  return context;
};
// const value = { theme, toggleTheme };