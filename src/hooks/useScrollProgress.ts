import { useEffect, useState } from "react";

export function useScrollProgress(brandRevealOffset = 180) {
    const [progress, setProgress] = useState(0);
    const [showBrandName, setShowBrandName] = useState(false);

    useEffect(() => {
        let ticking = false;

        const update = () => {
            const scrollTop = window.scrollY;
            const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
            const nextProgress =
                maxScroll > 0 ? Math.min(100, Math.max(0, (scrollTop / maxScroll) * 100)) : 0;

            setProgress(nextProgress);
            setShowBrandName(scrollTop > brandRevealOffset);
            ticking = false;
        };

        const onScroll = () => {
            if (!ticking) {
                ticking = true;
                window.requestAnimationFrame(update);
            }
        };

        update();
        window.addEventListener("scroll", onScroll, { passive: true });
        window.addEventListener("resize", onScroll, { passive: true });

        return () => {
            window.removeEventListener("scroll", onScroll);
            window.removeEventListener("resize", onScroll);
        };
    }, [brandRevealOffset]);

    return { progress, showBrandName };
}
