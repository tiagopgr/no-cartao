import React, { createContext, useContext, useState, useMemo, useEffect } from 'react';
import { Appearance } from 'react-native';
import { theme as appTheme } from '@/theme';

interface ThemeContextType {
  theme: {
    colors: typeof appTheme.colors;
    spacing: typeof appTheme.spacing;
    typography: typeof appTheme.typography;
    radius: typeof appTheme.radius;
  };
  toggleTheme: () => void;
  isDark: boolean;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isDark, setIsDark] = useState(Appearance.getColorScheme() === 'dark');

  useEffect(() => {
    const subscription = Appearance.addChangeListener(({ colorScheme }) => {
      setIsDark(colorScheme === 'dark');
    });
    return () => subscription.remove();
  }, []);

  const currentTheme = useMemo(() => {
    const selectedTheme = isDark ? appTheme.themes.dark : appTheme.themes.light;
    return {
      colors: selectedTheme.colors,
      spacing: appTheme.spacing,
      typography: appTheme.typography,
      radius: appTheme.radius,
    };
  }, [isDark]);

  const toggleTheme = () => {
    setIsDark(prev => !prev);
  };

  return (
    <ThemeContext.Provider value={{ theme: currentTheme, toggleTheme, isDark }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};