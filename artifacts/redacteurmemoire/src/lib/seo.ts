import { useEffect } from "react";

const SITE_URL = "https://www.redacteurmemoire.com";
const SITE_NAME = "Rédacteur Mémoire";
const DEFAULT_OG_IMAGE = `${SITE_URL}/opengraph.jpg`;

const DEFAULT_FR_LOCALES = [
  "fr", "fr-FR", "fr-BE", "fr-CH", "fr-LU", "fr-CA",
  "fr-MC", "fr-GP", "fr-MQ", "fr-GF", "fr-CI", "fr-ML",
  "fr-GN", "fr-AD",
];
const DEFAULT_EN_LOCALES = ["en", "en-US", "en-GB", "en-CA", "en-AU", "en-NZ"];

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

interface SeoOptions {
  /** Language of the current page (drives og:locale + hreflang self). */
  lang?: "fr" | "en";
  /** Optional alternate-language equivalent: { lang, path }. */
  alternate?: { lang: "fr" | "en"; path: string } | null;
}

function setHreflangLinks(canonical: string, currentPath: string, opts: SeoOptions) {
  document.querySelectorAll('link[rel="alternate"][hreflang]').forEach((el) => el.remove());

  const lang = opts.lang ?? "fr";
  const altPath = opts.alternate?.path;
  const altUrl = altPath ? `${SITE_URL}${altPath}` : null;

  const frUrl = lang === "fr" ? canonical : altUrl;
  const enUrl = lang === "en" ? canonical : altUrl;

  if (frUrl) {
    for (const locale of DEFAULT_FR_LOCALES) {
      const link = document.createElement("link");
      link.rel = "alternate";
      link.setAttribute("hreflang", locale);
      link.href = frUrl;
      document.head.appendChild(link);
    }
  }
  if (enUrl) {
    for (const locale of DEFAULT_EN_LOCALES) {
      const link = document.createElement("link");
      link.rel = "alternate";
      link.setAttribute("hreflang", locale);
      link.href = enUrl;
      document.head.appendChild(link);
    }
  }
  // x-default → FR by default
  const xd = document.createElement("link");
  xd.rel = "alternate";
  xd.setAttribute("hreflang", "x-default");
  xd.href = frUrl ?? canonical;
  document.head.appendChild(xd);
}

export function applySEO(title: string, description: string, path?: string, opts: SeoOptions = {}) {
  useEffect(() => {
    document.title = title;
    const canonical = path ? `${SITE_URL}${path}` : SITE_URL;
    const lang = opts.lang ?? "fr";

    document.documentElement.setAttribute("lang", lang);

    setMeta("description", description);
    setLink("canonical", canonical);

    setHreflangLinks(canonical, path ?? "/", opts);

    setMeta("og:title", title, "property");
    setMeta("og:description", description, "property");
    setMeta("og:url", canonical, "property");
    setMeta("og:type", "website", "property");
    setMeta("og:site_name", SITE_NAME, "property");
    setMeta("og:image", DEFAULT_OG_IMAGE, "property");
    setMeta("og:locale", lang === "en" ? "en_US" : "fr_FR", "property");

    setMeta("twitter:card", "summary_large_image");
    setMeta("twitter:title", title);
    setMeta("twitter:description", description);
    setMeta("twitter:image", DEFAULT_OG_IMAGE);

    setMeta("robots", "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1");
  }, [title, description, path, opts.lang, opts.alternate?.path]);
}

export function applyStructuredData(
  data: Record<string, unknown> | Record<string, unknown>[]
) {
  const items = Array.isArray(data) ? data : [data];
  const json = JSON.stringify(items);
  useEffect(() => {
    document.querySelectorAll('script[data-seo-ld]').forEach((el) => el.remove());
    items.forEach((entry, i) => {
      const script = document.createElement("script");
      script.type = "application/ld+json";
      script.setAttribute("data-seo-ld", String(i));
      script.textContent = JSON.stringify(entry);
      document.head.appendChild(script);
    });
    return () => {
      document.querySelectorAll('script[data-seo-ld]').forEach((el) => el.remove());
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [json]);
}

export const SITE = {
  url: "https://www.redacteurmemoire.com",
  name: "Rédacteur Mémoire",
  legalName: "Rédacteur Mémoire",
  email: "redaction@redacteurmemoire.com",
  phone: "+33661956495",
  whatsapp: "+33661956495",
};
