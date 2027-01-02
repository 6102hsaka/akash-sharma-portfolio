import React from "react";
import type { ReactNode } from "react";
import * as styles from "./Badge.module.css";

interface BadgeProps {
    variant?: "neutral" | "accent" | "live";
    className?: string;
    children: ReactNode;
}

export function Badge({ variant = "neutral", className = "", children }: BadgeProps) {
    return (
        <span className={`${styles.badge} ${styles[variant]} ${className}`.trim()}>{children}</span>
    );
}
