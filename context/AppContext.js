import { createContext, useContext, useState, useEffect } from 'react';
import { notification } from 'antd';

const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const [theme, setTheme] = useState('light'); 
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userName, setUserName] = useState('Guest');
  const [selectedCategory, setSelectedCategory] = useState(null); 

  useEffect(() => {
    setIsLoggedIn(true);
    setUserName('Guest');
    notification.success({
      message: 'Welcome Back!',
      description: `Logged in as Guest.`,
      placement: 'topRight',
    });
  }, []);

  const toggleTheme = () => {
    setTheme(prev => {
      const newTheme = prev === 'light' ? 'dark' : 'light';
      notification.info({
        message: 'Theme Changed',
        description: `Switched to ${newTheme} mode.`,
        placement: 'bottomLeft',
      });
      return newTheme;
    });
  };

  const contextValue = {
    theme,
    toggleTheme,
    isLoggedIn,
    userName,
    selectedCategory,
    setSelectedCategory,
  };

  return (
    <AppContext.Provider value={contextValue}>
      {children}
    </AppContext.Provider>
  );
};

export const useAppContext = () => {
  return useContext(AppContext);
};