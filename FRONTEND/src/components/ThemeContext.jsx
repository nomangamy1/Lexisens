import React, { createContext, useEffect, useState, useContext } from 'react';

const ThemeContext = createContext();

export const ThemeProvider = ({ children }) => {
  const [isNightMode, setIsNightMode] = useState(() => {
    const savedTheme = localStorage.getItem('lexisens-theme');
    if (savedTheme) return savedTheme === 'dark';
    return window.matchMedia('(prefers-color-scheme: dark)').matches;
  });

  const toggleNightMode = () => {
    setIsNightMode(prevMode => !prevMode);
  };

  useEffect(() => {
    const theme = isNightMode ? 'dark' : 'light';
    document.documentElement.dataset.theme = theme;
    document.documentElement.classList.toggle('dark', isNightMode);
    localStorage.setItem('lexisens-theme', theme);
  }, [isNightMode]);

  return (
    <ThemeContext.Provider value={{
      isNightMode,
      isDarkMode: isNightMode,
      toggleNightMode,
      toggleTheme: toggleNightMode
    }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => {
  return useContext(ThemeContext);
};

export default ThemeContext;