import { useState, useRef, useEffect } from "react";
import { ChevronDown, Check } from "lucide-react";
import { useTheme } from "../context/ThemeContext";

export default function ThemeSelector() {
    const [isOpen, setIsOpen] = useState(false);
    const { isDarkMode, toggleDarkMode, getColors } = useTheme();
    const colors = getColors();
    const dropdownRef = useRef(null);

    // Close dropdown when clicking outside
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
                setIsOpen(false);
            }
        };

        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    const handleSelect = (mode) => {
        if (mode === "dark" && !isDarkMode) toggleDarkMode();
        if (mode === "light" && isDarkMode) toggleDarkMode();
        setIsOpen(false);
    };

    return (
        <div className="relative" ref={dropdownRef}>
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="flex items-center gap-2 px-4 py-2 rounded-xl transition-colors"
                style={{
                    backgroundColor: colors.cardBg,
                    border: `1px solid ${colors.border}`,
                    color: colors.textPrimary
                }}
            >
                <span className="text-sm font-medium">
                    Theme: {isDarkMode ? "Dark" : "Light"}
                </span>
                <ChevronDown className="w-4 h-4" />
            </button>

            {isOpen && (
                <div
                    className="absolute right-0 mt-2 w-40 rounded-xl shadow-xl overflow-hidden z-50"
                    style={{
                        backgroundColor: colors.cardBg,
                        border: `1px solid ${colors.border}`,
                    }}
                >
                    {/* Dark Option */}
                    <button
                        onClick={() => handleSelect("dark")}
                        className="w-full text-left px-4 py-3 text-sm flex items-center justify-between hover:bg-opacity-10 hover:bg-white"
                        style={{ color: colors.textPrimary }}
                    >
                        <span>Dark</span>
                        {isDarkMode && <Check className="w-4 h-4" style={{ color: colors.accent1 }} />}
                    </button>

                    {/* Light Option */}
                    <button
                        onClick={() => handleSelect("light")}
                        className="w-full text-left px-4 py-3 text-sm flex items-center justify-between hover:bg-opacity-10 hover:bg-black"
                        style={{ color: colors.textPrimary }}
                    >
                        <span>Light</span>
                        {!isDarkMode && <Check className="w-4 h-4" style={{ color: colors.accent1 }} />}
                    </button>
                </div>
            )}
        </div>
    );
}
