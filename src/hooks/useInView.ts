import { useEffect, useRef, useState } from "react";

interface UseInViewOptions {
    threshold?: number;
    rootMargin?: string;
}

/**
 * Progressive scroll-reveal hook that is SSR/hydration safe:
 * - Renders visible ("true") on SSR and initial hydration (zero #418 mismatch, great LCP/no-JS).
 * - After mount, hides only elements currently below the viewport and reveals them on scroll.
 */
export function useInView<T extends HTMLElement>({
    threshold = 0.08,
    rootMargin = "0px 0px -32px 0px",
}: UseInViewOptions = {}) {
    const ref = useRef<T | null>(null);
    const [isVisible, setIsVisible] = useState(true);

    useEffect(() => {
        const node = ref.current;
        if (!node) {
            return;
        }
        if (
            window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ||
            typeof IntersectionObserver === "undefined"
        ) {
            return;
        }

        const rect = node.getBoundingClientRect();
        const isBelowFold = rect.top >= window.innerHeight * 0.96;
        if (!isBelowFold) {
            return;
        }

        setIsVisible(false);

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry?.isIntersecting) {
                    setIsVisible(true);
                    observer.disconnect();
                }
            },
            { threshold, rootMargin }
        );

        observer.observe(node);
        return () => observer.disconnect();
    }, [threshold, rootMargin]);

    return { ref, isVisible };
}
