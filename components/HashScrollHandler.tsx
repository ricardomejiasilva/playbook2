'use client';

import { useEffect } from "react";
import { useSearchParams } from "next/navigation";

export function HashScrollHandler() {
    const searchParams = useSearchParams();
    const hash = searchParams.get('hash');

    useEffect(() => {
        if (hash) {
            // Small delay to ensure the DOM is fully rendered
            setTimeout(() => {
                const element = document.getElementById(hash);
                if (element) {
                    element.scrollIntoView({ behavior: "smooth", block: "start" });
                }
            }, 100);
        }
    }, [hash]);

    return null;
}
