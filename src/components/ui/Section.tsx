import React from "react";
import type { ReactNode } from "react";
import { useInView } from "../../hooks/useInView";
import type { NavSectionId } from "../../types/portfolio";
import * as styles from "./Section.module.css";

interface SectionProps {
    id: NavSectionId;
    kicker: string;
    heading: string;
    headerAside?: ReactNode;
    children: ReactNode;
}

export function Section({ id, kicker, heading, headerAside, children }: SectionProps) {
    const { ref, isVisible } = useInView<HTMLElement>();

    return (
        <section
            id={id}
            ref={ref}
            aria-labelledby={`${id}-heading`}
            className={`${styles.section} reveal`}
            data-visible={isVisible ? "true" : "false"}
        >
            <div className={styles.header}>
                <div className={styles.headingGroup}>
                    <span className={styles.kicker}>{kicker}</span>
                    <h2 id={`${id}-heading`} className={styles.title}>
                        {heading}
                    </h2>
                </div>
                {headerAside}
            </div>
            {children}
        </section>
    );
}
