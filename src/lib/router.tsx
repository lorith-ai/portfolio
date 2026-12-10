import {
  useCallback,
  useEffect,
  useState,
  type AnchorHTMLAttributes,
  type MouseEvent,
  type ReactNode,
} from "react";
import { flushSync } from "react-dom";
import { RouterContext, useRouter } from "./routerContext";

/**
 * A deliberately small client-side router: the site has two route shapes
 * ("/" and "/work/:slug"), so a dependency would be overkill.
 * Netlify serves index.html for every path (see public/_redirects).
 */


const read = () => ({ path: window.location.pathname.replace(/\/+$/, "") || "/", hash: window.location.hash });

function scrollToHash(hash: string, behavior: ScrollBehavior = "auto") {
  if (!hash) {
    window.scrollTo({ top: 0, behavior: "instant" });
    return;
  }
  const el = document.getElementById(decodeURIComponent(hash.slice(1)));
  if (el) {
    el.scrollIntoView({ behavior });
    // Move focus for keyboard and screen reader users without a visible jump.
    if (!el.hasAttribute("tabindex")) el.setAttribute("tabindex", "-1");
    el.focus({ preventScroll: true });
  }
}

type DocWithVT = Document & { startViewTransition?: (cb: () => void) => unknown };

export function RouterProvider({ children }: { children: ReactNode }) {
  const [loc, setLoc] = useState(read);

  useEffect(() => {
    const onPop = () => setLoc(read());
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);

  // Initial deep link to a section.
  useEffect(() => {
    if (window.location.hash) requestAnimationFrame(() => scrollToHash(window.location.hash, "instant"));
  }, []);

  const navigate = useCallback((to: string) => {
    const url = new URL(to, window.location.origin);
    const next = { path: url.pathname.replace(/\/+$/, "") || "/", hash: url.hash };
    const samePage = next.path === read().path;
    window.history.pushState({}, "", url.pathname + url.hash);

    if (samePage) {
      setLoc(next);
      scrollToHash(next.hash, "smooth");
      return;
    }
    const swap = () => {
      flushSync(() => setLoc(next));
      scrollToHash(next.hash, "instant");
    };
    const doc = document as DocWithVT;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (doc.startViewTransition && !reduce) doc.startViewTransition(swap);
    else swap();
  }, []);

  return <RouterContext.Provider value={{ ...loc, navigate }}>{children}</RouterContext.Provider>;
}

type LinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & { to: string };

/** Internal link. External links should use a plain <a>. */
export function Link({ to, onClick, children, ...rest }: LinkProps) {
  const { navigate } = useRouter();
  const handle = (e: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(e);
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    navigate(to);
  };
  return (
    <a href={to} onClick={handle} {...rest}>
      {children}
    </a>
  );
}
