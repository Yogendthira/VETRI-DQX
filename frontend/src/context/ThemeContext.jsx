import { createContext, useContext, useState, useEffect } from "react";

// 10 Professional Themes with Light/Dark variants
// Single Default Theme with Green Outlines
export const THEMES = {
    "default": {
        id: "default",
        name: "Default Theme",
        description: "Standard theme with green accents",
        dark: {
            primary: "#000000", /* Pure black background for consistency */
            secondary: "#0a0a0a",
            accent1: "#00ff00", /* Bright Green for outlines/accents */
            accent2: "#059669",
            textPrimary: "#ffffff",
            textSecondary: "#a3a3a3",
            cardBg: "rgba(10, 10, 10, 0.9)",
            border: "#00ff00", /* Green outline */
        },
        light: {
            primary: "#ffffff",
            secondary: "#f5f5f5",
            accent1: "#008000", /* Darker Green for light mode visibility */
            accent2: "#16a34a",
            textPrimary: "#000000",
            textSecondary: "#404040",
            cardBg: "rgba(255, 255, 255, 0.95)",
            border: "#008000", /* Green outline */
        },
    },
};

const DEFAULT_THEME = "default";

const ThemeContext = createContext();

export function ThemeProvider({ children }) {
    const [isDarkMode, setIsDarkMode] = useState(() => {
        const saved = localStorage.getItem("darkMode");
        return saved ? saved === "true" : true;
    });

    const [currentTheme, setCurrentTheme] = useState(() => {
        const saved = localStorage.getItem("theme");
        // Validate that the saved theme exists
        if (saved && THEMES[saved]) {
            return saved;
        }
        return DEFAULT_THEME;
    });

    useEffect(() => {
        localStorage.setItem("darkMode", isDarkMode.toString());
        localStorage.setItem("theme", currentTheme);
    }, [isDarkMode, currentTheme]);

    const toggleDarkMode = () => setIsDarkMode(!isDarkMode);

    const getColors = () => {
        const theme = THEMES[currentTheme] || THEMES[DEFAULT_THEME];
        return isDarkMode ? theme.dark : theme.light;
    };

    const getThemeInfo = () => THEMES[currentTheme] || THEMES[DEFAULT_THEME];

    return (
        <ThemeContext.Provider
            value={{
                isDarkMode,
                toggleDarkMode,
                currentTheme,
                setCurrentTheme,
                getColors,
                getThemeInfo,
                themes: THEMES,
            }}
        >
            {children}
        </ThemeContext.Provider>
    );
}

export function useTheme() {
    const context = useContext(ThemeContext);
    if (!context) {
        throw new Error("useTheme must be used within ThemeProvider");
    }
    return context;
}
