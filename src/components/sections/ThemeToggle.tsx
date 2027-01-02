import React from "react";
import { FiMoon, FiSun } from "react-icons/fi";
import { messages } from "../../data/messages";
import type { ThemeMode } from "../../types/portfolio";
import * as styles from "./ThemeToggle.module.css";

interface ThemeToggleProps {
    theme: ThemeMode;
    onToggle: () => void;
}

export function ThemeToggle({ theme, onToggle }: ThemeToggleProps) {
    const label = theme === "dark" ? messages.nav.switchToLight : messages.nav.switchToDark;

    return (
        <button
            type="button"
            className={styles.toggle}
            onClick={onToggle}
            aria-label={label}
            title={label}
        >
            {theme === "dark" ? (
                <FiSun size={17} aria-hidden="true" />
            ) : (
                <FiMoon size={17} aria-hidden="true" />
            )}
        </button>
    );
}
