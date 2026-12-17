import React from "react";
import clsx from "clsx";
import Link from "@docusaurus/Link";
import Heading from "@theme/Heading";

// The 404 page, with a way back into the docs.
export default function NotFoundContent({ className }) {
  return (
    <main className={clsx("container margin-vert--xl", className)}>
      <div className="row">
        <div className="col col--6 col--offset-3">
          <Heading as="h1" className="hero__title">
            Page not found
          </Heading>
          <p>This page does not exist, or it has moved. Search the docs, or start from one of these pages.</p>
          <p style={{ display: "flex", flexWrap: "wrap", gap: "0.75rem" }}>
            <Link className="button button--primary" to="/user">
              Introduction
            </Link>
            <Link className="button button--secondary" to="/user/faq">
              FAQ
            </Link>
            <Link className="button button--secondary" to="/user/resources/links">
              Links & Resources
            </Link>
          </p>
        </div>
      </div>
    </main>
  );
}
