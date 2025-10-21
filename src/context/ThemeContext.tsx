import React, { createContext, useContext, useState, ReactNode } from "react";
import { useColorScheme } from "react-native";
import { MD3LightTheme, MD3DarkTheme, MD3Theme } from "react-native-paper";
import { COLORS } from "../utils/constants";

const lightTheme: MD3Theme = {
  ...MD3LightTheme,
  colors: {
    ...MD3LightTheme.colors,
    primary: COLORS.primary,
    primaryContainer: COLORS.primaryLight,
    secondary: COLORS.secondary,
    secondaryContainer: COLORS.accent,
    surface: COLORS.surface,
    surfaceVariant: COLORS.glassBorder,
    background: COLORS.background,
    error: COLORS.error,
    onError: COLORS.textLight,
    onPrimary: COLORS.textLight,
    onSecondary: COLORS.textLight,
    onSurface: COLORS.text,
    onBackground: COLORS.text,
    success: COLORS.success,
    warning: COLORS.warning,
    info: COLORS.info,
  } as any,
};

const darkTheme: MD3Theme = {
  ...MD3DarkTheme,
  colors: {
    ...MD3DarkTheme.colors,
    primary: COLORS.primaryLight,
    primaryContainer: COLORS.primaryDark,
    secondary: COLORS.secondary,
    secondaryContainer: COLORS.accent,
    surface: COLORS.surfaceDark,
    surfaceVariant: COLORS.glassBorderDark,
    background: COLORS.backgroundDark,
    error: COLORS.error,
    onError: COLORS.textLight,
    onPrimary: COLORS.textLight,
    onSecondary: COLORS.textLight,
    onSurface: COLORS.textLight,
    onBackground: COLORS.textLight,
    success: COLORS.success,
    warning: COLORS.warning,
    info: COLORS.info,
  } as any,
};

interface ThemeContextType {
  theme: MD3Theme;
  isDark: boolean;
  toggleTheme: () => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export const ThemeProvider: React.FC<{ children: ReactNode }> = ({
  children,
}) => {
  const systemColorScheme = useColorScheme();
  const [isDark, setIsDark] = useState(systemColorScheme === "dark");

  const toggleTheme = () => {
    setIsDark(!isDark);
  };

  const theme = isDark ? darkTheme : lightTheme;

  return (
    <ThemeContext.Provider value={{ theme, isDark, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error("useTheme must be used within a ThemeProvider");
  }
  return context;
};
