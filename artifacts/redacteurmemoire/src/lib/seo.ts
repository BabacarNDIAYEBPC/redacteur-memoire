import { useEffect } from "react";

const SITE_URL = "https://www.redacteurmemoire.com";
const SITE_NAME = "Rédacteur Mémoire";
const DEFAULT_OG_IMAGE = `${SITE_URL}/opengraph.jpg`;

const HREFLANG_LOCALES = [
  "fr", "fr-FR", "fr-BE", "fr-CH", "fr-LU", "fr-CA",
  "fr-MC", "fr-GP", "fr-MQ", "fr-GF", "fr-CI", "fr-ML",
  "fr-GN", "fr-AD", "en-US", "x-default"
];

function setMeta(name: string, content: string, attr: "name" | "property" = "name") {
  let el = document.querySelector(`meta[${attr}="${name}"]`);
  if (el) {
    el.setAttribute("content", content);
  } else {
    const m = document.createElement("meta");
    m.setAttribute(attr, name);
    m.content = content;
    document.head.appendChild(m);
  }
}

function setLink(rel: string, href: string) {
  let el = document.querySelector(`link[rel="${rel}"]`) as HTMLLinkElement | null;
  if (el) {
    el.href = href;
  } else {
    const l = document.createElement("link");
    l.rel = rel;
    l.href = href;
    document.head.appendChild(l);
  }
}

function setHreflangLinks(canonical: string) {
  document.querySelectorAll('link[rel="alternate"][hreflang]').forEach(el => el.remove());
  for (const locale of HREFLANG_LOCALES) {
    const link = document.createElement("link");
    link.rel = "alternate";
    link.setAttribute("hreflang", locale);
    link.href = canonical;
    document.head.appendChild(link);
  }
}

export function applySEO(title: string, description: string, path?: string) {
  useEffect(() => {
    document.title = title;

    const canonical = path ? `${SITE_URL}${path}` : SITE_URL;

    setMeta("description", description);
    setLink("canonical", canonical);

    setHreflangLinks(canonical);

    setMeta("og:title", title, "property");
    setMeta("og:description", description, "property");
    setMeta("og:url", canonical, "property");
    setMeta("og:type", "website", "property");
    setMeta("og:site_name", SITE_NAME, "property");
    setMeta("og:image", DEFAULT_OG_IMAGE, "property");
    setMeta("og:locale", "fr_FR", "property");

    setMeta("twitter:card", "summary_large_image");
    setMeta("twitter:title", title);
    setMeta("twitter:description", description);
    setMeta("twitter:image", DEFAULT_OG_IMAGE);

    setMeta("robots", "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1");
  }, [title, description, path]);
}

export function applyStructuredData(data: Record<string, unknown>) {
  useEffect(() => {
    let script = document.querySelector('script[data-seo-ld]') as HTMLScriptElement | null;
    if (!script) {
      script = document.createElement("script");
      script.type = "application/ld+json";
      script.setAttribute("data-seo-ld", "true");
      document.head.appendChild(script);
    }
    script.textContent = JSON.stringify(data);
    return () => {
      script?.remove();
    };
  }, [JSON.stringify(data)]);
}
