import { useEffect } from "react";

const clamp = (n: number) => (n < 0 ? 0 : n > 1 ? 1 : n);

/** How far the page has scrolled through a tall sticky section, 0 to 1. */
function progress(el: HTMLElement) {
  const span = el.offsetHeight - window.innerHeight;
  return span > 0 ? clamp(-el.getBoundingClientRect().top / span) : 0;
}

/**
 * Scroll-scrubbed scenes for the home page: the hero keying out and the work reel
 * moving sideways. Driven by the scroll position itself (no timed animation), so it
 * works in every browser and stays in the visitor's hands.
 */
export function useHomeScenes() {
  useEffect(() => {
    const hero = document.querySelector<HTMLElement>(".hero");
    const reel = document.querySelector<HTMLElement>(".reel");
    const track = reel?.querySelector<HTMLElement>(".reel-track") ?? null;
    let travel = 0;
    let raf = 0;

    const update = () => {
      raf = 0;
      if (hero) {
        const p = progress(hero);
        const s = hero.style;
        s.setProperty("--p", p.toFixed(4));
        s.setProperty("--key", clamp((p - 0.22) / 0.4).toFixed(4));
        s.setProperty("--flip", clamp((p - 0.36) / 0.24).toFixed(4));
        s.setProperty("--s1", (1 - clamp((p - 0.2) / 0.08)).toFixed(3));
        s.setProperty("--s2", (clamp((p - 0.24) / 0.08) * (1 - clamp((p - 0.52) / 0.08))).toFixed(3));
        s.setProperty("--s3", clamp((p - 0.56) / 0.08).toFixed(3));
      }
      if (reel && track) {
        track.style.transform = `translate3d(${(-progress(reel) * travel).toFixed(1)}px, 0, 0)`;
      }
    };
    const request = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    // One pixel of scroll moves the reel one pixel sideways.
    const measure = () => {
      if (reel && track) {
        travel = Math.max(0, track.scrollWidth - window.innerWidth);
        reel.style.height = `${Math.round(window.innerHeight + travel)}px`;
      }
      update();
    };

    measure();
    const ro = new ResizeObserver(measure);
    if (track) ro.observe(track);
    window.addEventListener("scroll", request, { passive: true });
    window.addEventListener("resize", measure);
    return () => {
      ro.disconnect();
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", request);
      window.removeEventListener("resize", measure);
    };
  }, []);
}
