// Adapted from miiree12lb.site (src/scrollReveal.js) for the video gallery
import { useLayoutEffect } from "react";

// The blocks that fade in and out while scrolling. Boxes move as one piece (what's inside
// them doesn't move again); headings, paragraphs and list items move on their own.
const BOXES = [
    // Home: each row's title bar and each slider move as one piece
    // (the cards inside a slider already slide sideways with the arrows)
    ".header", ".video-slider",
    // "View all" pages: every video moves on its own
    ".vertical-grid > .video-item", ".horizontal-grid > .video-item",
    // Page titles with their back button
    ".view-all-title",
];
const TEXT = ["h1", "h2", "h3", "h4", "p", "li"];
const SKIP = [...BOXES].map((s) => `${s} *`).join(", ");
const SELECTOR = `:is(${[...BOXES, ...TEXT].join(", ")}):not(${SKIP})`;

const FADE = 200; // pixels over which a block comes in from the bottom
const LEAVE = 110; // pixels over which it goes out, finishing as it reaches the navigation bar
const LEAVE_PHONE = 45; // the same on phones, where the screen is short and the bar is close
// The gallery has no tab bar, so phones are told apart by width (where its phone layout starts)
const PHONE = "(max-width: 800px)";
const RISE = 56; // how far it travels up while coming in
const SINK = 16; // how far it drifts up while going out at the top
const SMALL_IN = 0.86; // size it starts at when coming in
const SMALL_OUT = 0.86; // size it shrinks to when going out (the same as coming in)

const clamp = (n) => (n < 0 ? 0 : n > 1 ? 1 : n);

/* Blocks follow the scroll: a block comes in gradually as it rises from the bottom of the
   screen (or from under the phone's tab bar), growing from a smaller size and fading in, and fades out gradually as it slides under the
   navigation bar at the top. Scrolling back plays the same thing in reverse. What's on screen
   when a page opens rises in once, one block after another. Works in every browser; does
   nothing for people who ask their system for reduced motion. */
export default function useScrollReveal(pathname) {
    // Runs before the page is painted, so nothing shows and then hides again
    useLayoutEffect(() => {
        const route = document.getElementById("route");
        if (!route) return undefined;
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;

        let blocks = [];
        let leaveBy = LEAVE;
        let top = 0;
        let bottom = window.innerHeight;

        // The visible band: below the navigation bar, above the phone's tab bar
        const measureBars = () => {
            const nav = document.getElementById("nav-container");
            const tabs = document.querySelector(".tab-bar");
            top = nav ? Math.max(0, nav.getBoundingClientRect().bottom) : 0;
            const tabsTop = tabs ? tabs.getBoundingClientRect().top : window.innerHeight;
            bottom = Math.min(window.innerHeight, tabsTop > 0 ? tabsTop : window.innerHeight);
            leaveBy = tabs || window.matchMedia(PHONE).matches ? LEAVE_PHONE : LEAVE;
        };

        // What each block currently has applied, to work out where it really sits
        const applied = new WeakMap();
        // Side titles that stay in place while their section scrolls (position: sticky)
        const stickyOf = new WeakMap();

        const update = () => {
            // At the very top and bottom of the page nothing stays half faded
            const scrolled = window.scrollY;
            const left = document.documentElement.scrollHeight - window.innerHeight - scrolled;
            for (const el of blocks) {
                // Its position without our own movement, so the effect doesn't feed on itself
                const r = el.getBoundingClientRect();
                const a = applied.get(el) || { y: 0, s: 1 };
                const height = r.height / a.s;
                const realTop = r.top - a.y - (height * (1 - a.s)) / 2;

                // The same distance for every block, small or big, so short titles don't pop in
                const enter = clamp(Math.max((bottom - realTop) / FADE, 1 - left / FADE));
                let leave;
                const sticky = stickyOf.get(el);
                if (sticky) {
                    // A side title only goes when its section pushes it up to the navigation bar
                    const stuckAt = parseFloat(getComputedStyle(sticky).top) || top;
                    // It fades and shrinks while pushed up from where it sticks until half of it is under the bar
                    const room = Math.max(stuckAt - top + sticky.offsetHeight * 0.5, 1);
                    const pushed = Math.max(0, stuckAt - sticky.getBoundingClientRect().top);
                    leave = clamp(Math.max(1 - pushed / room, 1 - scrolled / leaveBy));
                } else {
                    leave = clamp(Math.max((realTop - top) / leaveBy, 1 - scrolled / leaveBy));
                }

                const shown = Math.min(enter, leave);
                el.style.opacity = shown === 1 ? "" : String(shown);
                // Ease the movement so it slows down as it arrives
                const e = 1 - (1 - enter) ** 3;
                const y = shown === 1 ? 0 : (1 - e) * RISE - (1 - leave) * SINK;
                const scale = shown === 1 ? 1 : (SMALL_IN + (1 - SMALL_IN) * e) * (SMALL_OUT + (1 - SMALL_OUT) * leave);
                el.style.transform = shown === 1 ? "" : `translateY(${y.toFixed(1)}px) scale(${scale.toFixed(3)})`;
                applied.set(el, { y, s: scale });
            }
        };

        const stickyParent = (el) => {
            for (let n = el.parentElement; n && n !== route; n = n.parentElement) {
                if (getComputedStyle(n).position === "sticky") return n;
            }
            return null;
        };

        let frame = 0;
        const schedule = () => {
            if (!frame) frame = requestAnimationFrame(() => { frame = 0; update(); });
        };

        let order = 0;
        const collect = () => {
            route.querySelectorAll(SELECTOR).forEach((el) => {
                if (el.classList.contains("reveal")) return;
                el.classList.add("reveal");
                const sticky = stickyParent(el);
                if (sticky) stickyOf.set(el, sticky);
                const r = el.getBoundingClientRect();
                if (r.bottom > top && r.top < bottom) {
                    // On screen as the page opens: rise in once, one after another
                    el.style.animationDelay = `${Math.min(order++ * 80, 640)}ms`;
                    el.classList.add("reveal-intro");
                    el.addEventListener("animationend", () => {
                        el.classList.remove("reveal-intro");
                        el.style.animationDelay = "";
                    }, { once: true });
                }
            });
            blocks = [...route.querySelectorAll(".reveal")];
        };

        measureBars();
        collect();
        update();

        // New content (a lazy page, an opened list) joins in
        let queued = false;
        const mo = new MutationObserver(() => {
            if (queued) return;
            queued = true;
            requestAnimationFrame(() => { queued = false; collect(); update(); });
        });
        mo.observe(route, { childList: true, subtree: true });

        const onResize = () => { measureBars(); schedule(); };
        window.addEventListener("scroll", schedule, { passive: true });
        window.addEventListener("resize", onResize);

        return () => {
            cancelAnimationFrame(frame);
            mo.disconnect();
            window.removeEventListener("scroll", schedule);
            window.removeEventListener("resize", onResize);
        };
    }, [pathname]);
}
