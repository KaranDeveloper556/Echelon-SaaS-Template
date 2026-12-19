import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { siteContent } from "../content/siteContent";

type PageKey = keyof typeof siteContent.seo.pages;

const setMeta = (
  selector: string,
  attr: "name" | "property",
  key: string,
  value: string,
) => {
  let tag = document.head.querySelector<HTMLMetaElement>(selector);
  if (!tag) {
    tag = document.createElement("meta");
    tag.setAttribute(attr, key);
    document.head.appendChild(tag);
  }
  tag.content = value;
};

const setCanonical = (href: string) => {
  let link = document.head.querySelector<HTMLLinkElement>(
    'link[rel="canonical"]',
  );
  if (!link) {
    link = document.createElement("link");
    link.rel = "canonical";
    document.head.appendChild(link);
  }
  link.href = href;
};

/**
 * Sets the browser tab title, meta description, canonical link and
 * social-sharing tags for a page, using the `seo` section of siteContent.
 */
const usePageMeta = (page: PageKey) => {
  const { pathname } = useLocation();

  useEffect(() => {
    const { titleSuffix, pages } = siteContent.seo;
    const { title, description } = pages[page];
    const fullTitle = page === "home" ? title : `${title}${titleSuffix}`;
    const url = `${siteContent.settings.siteUrl}${pathname === "/" ? "" : pathname}`;

    document.title = fullTitle;
    setMeta('meta[name="description"]', "name", "description", description);
    setMeta('meta[property="og:title"]', "property", "og:title", fullTitle);
    setMeta(
      'meta[property="og:description"]',
      "property",
      "og:description",
      description,
    );
    setMeta('meta[property="og:url"]', "property", "og:url", url);
    setMeta('meta[name="twitter:title"]', "name", "twitter:title", fullTitle);
    setMeta(
      'meta[name="twitter:description"]',
      "name",
      "twitter:description",
      description,
    );
    setMeta(
      'meta[name="robots"]',
      "name",
      "robots",
      page === "notFound" ? "noindex" : "index, follow",
    );
    setCanonical(url);
  }, [page, pathname]);
};

export default usePageMeta;
