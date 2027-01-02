import React from "react";
import type { AnchorHTMLAttributes, ReactNode } from "react";
import { messages } from "../../data/messages";

interface ExternalLinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
    href: string;
    children: ReactNode;
}

export function ExternalLink({ href, children, ...rest }: ExternalLinkProps) {
    return (
        <a href={href} target="_blank" rel="noopener noreferrer" {...rest}>
            {children}
            <span className="sr-only"> {messages.common.externalLinkSrOnly}</span>
        </a>
    );
}
