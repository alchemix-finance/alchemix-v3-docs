import React from "react";

/**
 * A link drawn as an outlined button, for a page's one or two real actions (open a
 * report, download a logo). Running text uses ordinary links.
 *
 *   <ButtonLink href="https://example.com/report">Read the report</ButtonLink>
 *   <ButtonLink href="/file.pdf" download>Download</ButtonLink>
 *   <ButtonLink href="/file.pdf" variant="secondary" newTab>View</ButtonLink>
 *
 * `download` may be `true` or the file name to save as. A link to another
 * site opens in a new tab.
 */
export default function ButtonLink({ href, variant = "secondary", download, newTab, label, children }) {
  const external = /^https?:\/\//.test(href);
  const blank = newTab ?? external;
  return (
    <a
      className={`button button--${variant} button--sm`}
      href={href}
      aria-label={label}
      {...(download ? { download: download === true ? "" : download } : {})}
      {...(blank ? { target: "_blank", rel: "noopener noreferrer" } : {})}
    >
      {children}
    </a>
  );
}
