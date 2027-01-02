import React from "react";
import { useEffect, useState } from "react";
import { FiMenu, FiX } from "react-icons/fi";
import { messages } from "../../data/messages";
import { navItems } from "../../data/portfolio";
import { useActiveSection } from "../../hooks/useActiveSection";
import { useScrollProgress } from "../../hooks/useScrollProgress";
import type { NavSectionId, ThemeMode } from "../../types/portfolio";
import { Button } from "../ui/Button";
import { ThemeToggle } from "./ThemeToggle";
import * as styles from "./Navbar.module.css";

interface NavbarProps {
    theme: ThemeMode;
    onToggleTheme: () => void;
}

const SECTION_IDS: readonly NavSectionId[] = navItems.map((item) => item.id);

export function Navbar({ theme, onToggleTheme }: NavbarProps) {
    const [menuOpen, setMenuOpen] = useState(false);
    const { progress, showBrandName } = useScrollProgress(180);
    const activeId = useActiveSection(SECTION_IDS);

    useEffect(() => {
        if (!menuOpen) {
            return;
        }
        const onKeyDown = (event: KeyboardEvent) => {
            if (event.key === "Escape") {
                setMenuOpen(false);
            }
        };
        document.body.style.overflow = "hidden";
        window.addEventListener("keydown", onKeyDown);
        return () => {
            document.body.style.overflow = "";
            window.removeEventListener("keydown", onKeyDown);
        };
    }, [menuOpen]);

    const closeMenu = () => setMenuOpen(false);

    return (
        <>
            <header className={styles.header}>
                <div className={`page-container ${styles.inner}`}>
                    <a
                        href="#top"
                        className={styles.brand}
                        aria-label={messages.common.brandHomeAriaLabel}
                    >
                        <span className={styles.monogram} aria-hidden="true">
                            {messages.common.brandMonogram}
                        </span>
                        <span
                            className={`${styles.brandName} ${
                                showBrandName ? styles.brandNameVisible : ""
                            }`.trim()}
                        >
                            {messages.common.brandFullName}
                        </span>
                    </a>

                    <nav className={styles.desktopNav} aria-label={messages.nav.primaryAriaLabel}>
                        {navItems.map((item) =>
                            item.isButton ? (
                                <Button
                                    key={item.id}
                                    href={item.href}
                                    variant="secondary"
                                    size="compact"
                                >
                                    {item.label}
                                </Button>
                            ) : (
                                <a
                                    key={item.id}
                                    href={item.href}
                                    className={styles.navLink}
                                    aria-current={activeId === item.id ? "location" : undefined}
                                >
                                    {item.label}
                                </a>
                            )
                        )}
                        <ThemeToggle theme={theme} onToggle={onToggleTheme} />
                    </nav>

                    <div className={styles.mobileControls}>
                        <ThemeToggle theme={theme} onToggle={onToggleTheme} />
                        <button
                            type="button"
                            className={styles.menuButton}
                            onClick={() => setMenuOpen(true)}
                            aria-expanded={menuOpen}
                            aria-controls="mobile-drawer"
                            aria-label={messages.nav.openMenuAriaLabel}
                        >
                            <span>{messages.nav.menuLabel}</span>
                            <FiMenu size={16} aria-hidden="true" />
                        </button>
                    </div>
                </div>
                <div className={styles.progressTrack} aria-hidden="true">
                    <div className={styles.progressFill} style={{ width: `${progress}%` }} />
                </div>
            </header>

            {menuOpen ? (
                <>
                    <div
                        className={styles.drawerBackdrop}
                        onClick={closeMenu}
                        aria-hidden="true"
                    />
                    <nav
                        id="mobile-drawer"
                        className={styles.drawer}
                        aria-label={messages.nav.mobileAriaLabel}
                    >
                        <div className={styles.drawerHeader}>
                            <span className={styles.monogram} aria-hidden="true">
                                {messages.common.brandMonogram}
                            </span>
                            <button
                                type="button"
                                className={styles.menuButton}
                                onClick={closeMenu}
                                aria-label={messages.nav.closeMenuAriaLabel}
                            >
                                <FiX size={18} aria-hidden="true" />
                            </button>
                        </div>
                        <div className={styles.drawerLinks}>
                            {navItems.map((item) => (
                                <a
                                    key={item.id}
                                    href={item.href}
                                    className={styles.drawerLink}
                                    onClick={closeMenu}
                                    aria-current={activeId === item.id ? "location" : undefined}
                                >
                                    {item.label}
                                </a>
                            ))}
                        </div>
                    </nav>
                </>
            ) : null}
        </>
    );
}
