import React from "react";
import type { ReactNode } from "react";
import { messages } from "../../data/messages";
import * as styles from "./IconLink.module.css";

interface IconLinkProps {
    href: string;
    ariaLabel: string;
    external?: boolean;
    children: ReactNode;
}

export function IconLink({ href, ariaLabel, external = false, children }: IconLinkProps) {
    return (
        <a
            href={href}
            aria-label={ariaLabel}
            className={styles.iconLink}
            target={external ? "_blank" : undefined}
            rel={external ? "noopener noreferrer" : undefined}
        >
            {children}
            {external ? (
                <span className="sr-only"> {messages.common.externalLinkSrOnly}</span>
            ) : null}
        </a>
    );
}
