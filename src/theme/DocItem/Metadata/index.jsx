import React from "react";
import Head from "@docusaurus/Head";
import { PageMetadata } from "@docusaurus/theme-common";
import { useDoc } from "@docusaurus/plugin-content-docs/client";
import shareCards from "@site/src/data/share-cards.json";

// Each page links to its own preview card in static/img/social, named after
// its address. Pages without a card keep the site-wide card.
const cards = new Set(shareCards);

export default function DocItemMetadata() {
  const { metadata, frontMatter, assets } = useDoc();
  const key = metadata.permalink.replace(/^\/|\/$/g, "");
  const card = cards.has(key) ? `/img/social/${key}.jpg` : undefined;
  const alt = `Alchemix Docs: ${metadata.title}`;
  return (
    <>
      <PageMetadata
        title={metadata.title}
        description={metadata.description}
        keywords={frontMatter.keywords}
        image={assets.image ?? frontMatter.image ?? card}
      />
      {card && !(assets.image ?? frontMatter.image) && (
        <Head>
          <meta property="og:image:alt" content={alt} />
          <meta name="twitter:image:alt" content={alt} />
        </Head>
      )}
    </>
  );
}
