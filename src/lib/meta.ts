import { useEffect } from "react";
import { site } from "../data/site";

function setMeta(selector: string, attr: "content" | "href", value: string) {
  const el = document.head.querySelector(selector);
  if (el) el.setAttribute(attr, value);
}

/** Keeps title, description, canonical and social tags in step with the route. */
export function useMeta(title: string, description: string, path: string, image = "/og.png") {
  useEffect(() => {
    const url = site.url + (path === "/" ? "/" : path);
    document.title = title;
    setMeta('meta[name="description"]', "content", description);
    setMeta('link[rel="canonical"]', "href", url);
    setMeta('meta[property="og:title"]', "content", title);
    setMeta('meta[property="og:description"]', "content", description);
    setMeta('meta[property="og:url"]', "content", url);
    setMeta('meta[property="og:image"]', "content", site.url + image);
    setMeta('meta[name="twitter:title"]', "content", title);
    setMeta('meta[name="twitter:description"]', "content", description);
    setMeta('meta[name="twitter:image"]', "content", site.url + image);
  }, [title, description, path, image]);
}
