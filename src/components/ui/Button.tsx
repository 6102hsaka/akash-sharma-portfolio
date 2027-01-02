import React from "react";
import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";
import { messages } from "../../data/messages";
import * as styles from "./Button.module.css";

interface BaseProps {
    variant?: "primary" | "secondary";
    size?: "default" | "compact";
    fullWidthMobile?: boolean;
    className?: string;
    children: ReactNode;
}

type ButtonProps = BaseProps &
    Omit<ButtonHTMLAttributes<HTMLButtonElement>, keyof BaseProps> & {
        href?: undefined;
    };

type LinkButtonProps = BaseProps &
    Omit<AnchorHTMLAttributes<HTMLAnchorElement>, keyof BaseProps> & {
        href: string;
        external?: boolean;
    };

export function Button(props: ButtonProps | LinkButtonProps) {
    const {
        variant = "primary",
        size = "default",
        fullWidthMobile = false,
        className = "",
        children,
    } = props;

    const classes = [
        styles.button,
        styles[variant],
        size === "compact" ? styles.compact : "",
        fullWidthMobile ? styles.fullWidthMobile : "",
        className,
    ]
        .filter(Boolean)
        .join(" ");

    if (typeof props.href === "string") {
        const {
            variant: _v,
            size: _s,
            fullWidthMobile: _f,
            className: _c,
            children: _ch,
            external,
            ...anchorProps
        } = props;

        return (
            <a
                className={classes}
                target={external ? "_blank" : anchorProps.target}
                rel={external ? "noopener noreferrer" : anchorProps.rel}
                {...anchorProps}
            >
                {children}
                {external ? (
                    <span className="sr-only"> {messages.common.externalLinkSrOnly}</span>
                ) : null}
            </a>
        );
    }

    const {
        variant: _v,
        size: _s,
        fullWidthMobile: _f,
        className: _c,
        children: _ch,
        type = "button",
        ...buttonProps
    } = props;

    return (
        <button type={type} className={classes} {...buttonProps}>
            {children}
        </button>
    );
}
