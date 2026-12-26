import { useLayoutEffect } from "react";
import { useLocation } from "react-router-dom";
import { getRouteSeo, DEFAULT_SEO_IMAGE } from "@/components/seo/routeMeta";

function siteOrigin(): string {
  const env = import.meta.env.VITE_SITE_URL as string | undefined;
  if (env) return env.replace(/\/+$/, "");
  if (typeof window !== "undefined") return window.location.origin;
  return "";
}

function absoluteUrl(origin: string, path: string): string {
  if (path === "/" || path === "") return `${origin}/`;
  return `${origin}${path}`;
}

function setTitle(title: string) {
  const existing = document.head.querySelector("title");
  if (existing) {
    existing.textContent = title;
    return;
  }
  const el = document.createElement("title");
  el.textContent = title;
  document.head.appendChild(el);
}

function setMeta(attribute: "name" | "property", key: string, content: string) {
  const selector = `meta[${attribute}="${key}"]`;
  const nodes = Array.from(document.head.querySelectorAll<HTMLMetaElement>(selector));

  if (nodes.length === 0) {
    const el = document.createElement("meta");
    el.setAttribute(attribute, key);
    el.setAttribute("content", content);
    document.head.appendChild(el);
    return;
  }

  nodes.forEach((node, index) => {
    if (index === 0) {
      node.setAttribute("content", content);
    } else {
      node.remove();
    }
  });
}

function removeMeta(attribute: "name" | "property", key: string) {
  document.head
    .querySelectorAll(`meta[${attribute}="${key}"]`)
    .forEach((node) => node.remove());
}

function setCanonical(href: string | null) {
  const nodes = Array.from(document.head.querySelectorAll<HTMLLinkElement>('link[rel="canonical"]'));

  if (!href) {
    nodes.forEach((node) => node.remove());
    return;
  }

  if (nodes.length === 0) {
    const el = document.createElement("link");
    el.setAttribute("rel", "canonical");
    el.setAttribute("href", href);
    document.head.appendChild(el);
    return;
  }

  nodes.forEach((node, index) => {
    if (index === 0) {
      node.setAttribute("href", href);
    } else {
      node.remove();
    }
  });
}

export default function SeoManager() {
  const { pathname } = useLocation();

  useLayoutEffect(() => {
    const origin = siteOrigin();
    const seo = getRouteSeo(pathname);

    if (!seo) {
      setTitle("Page Not Found | Golden Coast Doors");
      setMeta("name", "description", "The page you were looking for could not be found.");
      removeMeta("name", "keywords");
      setMeta("name", "robots", "noindex, follow");
      setCanonical(null);
      setMeta("property", "og:title", "Page Not Found | Golden Coast Doors");
      setMeta("property", "og:description", "The page you were looking for could not be found.");
      setMeta("property", "og:type", "website");
      setMeta("property", "og:image", DEFAULT_SEO_IMAGE);
      setMeta("name", "twitter:title", "Page Not Found | Golden Coast Doors");
      setMeta("name", "twitter:description", "The page you were looking for could not be found.");
      setMeta("name", "twitter:image", DEFAULT_SEO_IMAGE);
      return;
    }

    const url = absoluteUrl(origin, seo.path);
    const image = seo.image || DEFAULT_SEO_IMAGE;

    setTitle(seo.title);
    setMeta("name", "description", seo.description);
    setMeta("name", "keywords", seo.keywords);
    removeMeta("name", "robots");
    setCanonical(url);

    setMeta("property", "og:title", seo.title);
    setMeta("property", "og:description", seo.description);
    setMeta("property", "og:url", url);
    setMeta("property", "og:type", seo.type);
    setMeta("property", "og:image", image);
    setMeta("property", "og:image:alt", seo.title);

    setMeta("name", "twitter:card", "summary_large_image");
    setMeta("name", "twitter:title", seo.title);
    setMeta("name", "twitter:description", seo.description);
    setMeta("name", "twitter:image", image);
    setMeta("name", "twitter:image:alt", seo.title);
  }, [pathname]);

  return null;
}