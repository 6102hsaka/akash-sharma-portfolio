import { useEffect, useState } from "react";
import type { NavSectionId } from "../types/portfolio";

export function useActiveSection(sectionIds: readonly NavSectionId[]) {
    const [activeId, setActiveId] = useState<NavSectionId | null>(null);

    useEffect(() => {
        if (typeof IntersectionObserver === "undefined") {
            return;
        }

        const observer = new IntersectionObserver(
            (entries) => {
                const visible = entries
                    .filter((entry) => entry.isIntersecting)
                    .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);

                const firstVisible = visible[0];
                if (firstVisible?.target.id) {
                    setActiveId(firstVisible.target.id as NavSectionId);
                }
            },
            {
                rootMargin: "-20% 0px -65% 0px",
                threshold: 0,
            }
        );

        const elements = sectionIds
            .map((id) => document.getElementById(id))
            .filter((el): el is HTMLElement => el !== null);

        elements.forEach((el) => observer.observe(el));
        return () => observer.disconnect();
    }, [sectionIds]);

    return activeId;
}
