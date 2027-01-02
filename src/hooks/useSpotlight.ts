import { useCallback } from "react";
import type { PointerEvent } from "react";

export function useSpotlight() {
    return useCallback((event: PointerEvent<HTMLElement>) => {
        if (event.pointerType !== "mouse") {
            return;
        }
        const rect = event.currentTarget.getBoundingClientRect();
        event.currentTarget.style.setProperty("--mx", `${event.clientX - rect.left}px`);
        event.currentTarget.style.setProperty("--my", `${event.clientY - rect.top}px`);
    }, []);
}
