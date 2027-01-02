import React from "react";
interface SnowflakeIconProps {
    className?: string;
}

export function SnowflakeIcon({ className }: SnowflakeIconProps) {
    return (
        <svg
            viewBox="0 0 24 24"
            width="24"
            height="24"
            className={className}
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
        >
            <path d="M12 2v20M2 12h20M4.9 4.9l14.2 14.2M19.1 4.9L4.9 19.1" />
            <path d="M9.5 4.5L12 7l2.5-2.5M9.5 19.5L12 17l2.5 2.5M4.5 9.5L7 12l-2.5 2.5M19.5 9.5L17 12l2.5 2.5" />
        </svg>
    );
}
