import { useCallback, useEffect, useState } from "react";
import type { ThemeMode } from "../types/portfolio";

const STORAGE_KEY = "portfolio-theme";

export function useTheme() {
    // Match SSR initial render ("dark") to prevent React hydration mismatch (#418).
    // The inline head script already sets the real data-theme before first paint.
    const [theme, setTheme] = useState<ThemeMode>("dark");
    const [hydrated, setHydrated] = useState(false);

    useEffect(() => {
        const attr = document.documentElement.getAttribute("data-theme");
        const initial: ThemeMode = attr === "light" ? "light" : "dark";
        setTheme(initial);
        setHydrated(true);
    }, []);

    useEffect(() => {
        if (!hydrated) {
            return;
        }
        document.documentElement.setAttribute("data-theme", theme);
        try {
            localStorage.setItem(STORAGE_KEY, theme);
        } catch {
            // Ignore storage errors (e.g. private browsing restrictions)
        }
    }, [theme, hydrated]);

    const toggleTheme = useCallback(() => {
        setTheme((prev) => (prev === "dark" ? "light" : "dark"));
    }, []);

    return { theme, setTheme, toggleTheme };
}
