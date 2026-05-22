import { useEffect } from "react";
import { SITE_URL } from "@/lib/constants";

export interface SeoConfig {
  title: string;
  description: string;
  path: string;
  image?: string;
  type?: "website" | "article";
  publishedTime?: string;
  jsonLd?: object | object[];
}

function upsertMeta(selector: string, attr: string, attrValue: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(selector);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attr, attrValue);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
}

function upsertLink(rel: string, href: string) {
  let el = document.head.querySelector<HTMLLinkElement>(`link[rel="${rel}"]`);
  if (!el) {
    el = document.createElement("link");
    el.setAttribute("rel", rel);
    document.head.appendChild(el);
  }
  el.setAttribute("href", href);
}

export function useSeo(cfg: SeoConfig) {
  useEffect(() => {
    const url = `${SITE_URL}${cfg.path}`;
    const image = cfg.image ?? `${SITE_URL}/og-default.png`;
    const type = cfg.type ?? "website";

    document.title = cfg.title;

    upsertMeta(`meta[name="description"]`, "name", "description", cfg.description);
    upsertLink("canonical", url);

    upsertMeta(`meta[property="og:title"]`, "property", "og:title", cfg.title);
    upsertMeta(`meta[property="og:description"]`, "property", "og:description", cfg.description);
    upsertMeta(`meta[property="og:url"]`, "property", "og:url", url);
    upsertMeta(`meta[property="og:type"]`, "property", "og:type", type);
    upsertMeta(`meta[property="og:image"]`, "property", "og:image", image);
    upsertMeta(`meta[property="og:locale"]`, "property", "og:locale", "fr_FR");
    upsertMeta(`meta[property="og:site_name"]`, "property", "og:site_name", "Excellence Catalane");

    upsertMeta(`meta[name="twitter:card"]`, "name", "twitter:card", "summary_large_image");
    upsertMeta(`meta[name="twitter:title"]`, "name", "twitter:title", cfg.title);
    upsertMeta(`meta[name="twitter:description"]`, "name", "twitter:description", cfg.description);
    upsertMeta(`meta[name="twitter:image"]`, "name", "twitter:image", image);

    if (cfg.publishedTime) {
      upsertMeta(`meta[property="article:published_time"]`, "property", "article:published_time", cfg.publishedTime);
    }

    const scripts: HTMLScriptElement[] = [];
    if (cfg.jsonLd) {
      const arr = Array.isArray(cfg.jsonLd) ? cfg.jsonLd : [cfg.jsonLd];
      arr.forEach((obj, idx) => {
        const s = document.createElement("script");
        s.type = "application/ld+json";
        s.setAttribute("data-seo-runtime", `${idx}`);
        s.textContent = JSON.stringify(obj);
        document.head.appendChild(s);
        scripts.push(s);
      });
    }

    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });

    return () => {
      scripts.forEach((s) => s.remove());
    };
  }, [cfg.title, cfg.description, cfg.path, cfg.image, cfg.type, cfg.publishedTime, JSON.stringify(cfg.jsonLd)]);
}

export function breadcrumbsLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      item: `${SITE_URL}${it.path}`,
    })),
  };
}

export function faqLd(faq: { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faq.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}
