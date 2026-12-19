import { Fragment, type ReactNode } from "react";

/** True for full web addresses ("https://...", "//cdn..."). */
export const isExternalUrl = (url: string) => /^(https?:)?\/\//.test(url);

/** Adds ?key=value (or &key=value) to a link. */
export const withQueryParam = (url: string, key: string, value: string) =>
  `${url}${url.includes("?") ? "&" : "?"}${key}=${encodeURIComponent(value)}`;

/** Replaces {placeholders} in content text, e.g. fill("Hi {name}", { name: "Jo" }). */
export const fill = (text: string, values: Record<string, string | number>) =>
  text.replace(/\{(\w+)\}/g, (match, key: string) =>
    key in values ? String(values[key]) : match,
  );

/** Turns **bold** markers in content text into highlighted <b> elements. */
export const renderEmphasis = (text: string, className = "") =>
  text.split(/(\*\*[^*]+\*\*)/g).map((part, index): ReactNode => {
    if (part.startsWith("**") && part.endsWith("**")) {
      return (
        <b key={index} className={className}>
          {part.slice(2, -2)}
        </b>
      );
    }
    return <Fragment key={index}>{part}</Fragment>;
  });
