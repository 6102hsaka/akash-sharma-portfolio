import React from "react";
import type { AnchorHTMLAttributes, HTMLAttributes, ReactNode } from "react";
import { useSpotlight } from "../../hooks/useSpotlight";
import { messages } from "../../data/messages";
import * as styles from "./Card.module.css";

interface BaseProps {
    interactive?: boolean;
    className?: string;
    children: ReactNode;
}

type DivCardProps = BaseProps &
    Omit<HTMLAttributes<HTMLElement>, keyof BaseProps> & {
        as?: "div" | "article" | "aside";
        href?: undefined;
    };

type LinkCardProps = BaseProps &
    Omit<AnchorHTMLAttributes<HTMLAnchorElement>, keyof BaseProps> & {
        as: "a";
        href: string;
        external?: boolean;
    };

export function Card(props: DivCardProps | LinkCardProps) {
    const handlePointerMove = useSpotlight();
    const { interactive = false, className = "", children } = props;
    const classes = [styles.card, interactive ? styles.interactive : "", className]
        .filter(Boolean)
        .join(" ");

    if (props.as === "a") {
        const {
            as: _as,
            interactive: _i,
            className: _c,
            children: _ch,
            external,
            ...anchorProps
        } = props;

        return (
            <a
                className={classes}
                onPointerMove={handlePointerMove}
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
        as: Tag = "div",
        interactive: _i,
        className: _c,
        children: _ch,
        ...elementProps
    } = props;

    return (
        <Tag className={classes} onPointerMove={handlePointerMove} {...elementProps}>
            {children}
        </Tag>
    );
}
