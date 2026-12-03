"use client";

import { useEffect } from "react";

// Handles: reveal-on-scroll, nav scroll-spy, header shadow.
// Renders nothing, so page.tsx can stay a server component.
export default function ScrollEffects() {
    useEffect(() => {
        const root = document.documentElement;
        const reduceMotion = window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        ).matches;

        /* ---------- 1. Reveal on scroll ---------- */
        let revealObserver: IntersectionObserver | undefined;

        if (!reduceMotion) {
            // CSS only hides [data-reveal] once this class exists,
            // so content stays visible if JS fails.
            root.classList.add("reveal-ready");

            revealObserver = new IntersectionObserver(
                (entries) => {
                    entries.forEach((entry) => {
                        if (!entry.isIntersecting) return;
                        const el = entry.target as HTMLElement;
                        el.classList.add("is-visible");
                        revealObserver?.unobserve(el); // animate once only

                        // After the animation, drop the attribute so the element's own
                        // hover transitions (cards) are fully restored.
                        window.setTimeout(() => {
                            el.removeAttribute("data-reveal");
                            el.classList.remove("is-visible");
                        }, 1800);
                    });
                },
                { threshold: 0.12, rootMargin: "0px 0px -8% 0px" }
            );

            document
                .querySelectorAll("[data-reveal]")
                .forEach((el) => revealObserver!.observe(el));
        }

        /* ---------- 2. Nav scroll-spy ---------- */
        const links = Array.from(
            document.querySelectorAll<HTMLAnchorElement>(".main-nav a")
        );
        const spy = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (!entry.isIntersecting) return;
                    const id = `#${entry.target.id}`;
                    links.forEach((a) =>
                        a.classList.toggle("active", a.getAttribute("href") === id)
                    );
                });
            },
            // Trigger when a section crosses the middle band of the viewport
            { rootMargin: "-40% 0px -55% 0px" }
        );
        document
            .querySelectorAll<HTMLElement>("section[id]")
            .forEach((s) => spy.observe(s));

        /* ---------- 3. Header shadow after scrolling ---------- */
        const header = document.querySelector(".main-header");
        const onScroll = () =>
            header?.classList.toggle("is-scrolled", window.scrollY > 10);
        onScroll();
        window.addEventListener("scroll", onScroll, { passive: true });

        return () => {
            revealObserver?.disconnect();
            spy.disconnect();
            window.removeEventListener("scroll", onScroll);
        };
    }, []);

    return null;
}