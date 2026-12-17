import React from "react";
import ButtonLink from "@site/src/components/ButtonLink";
import styles from "./styles.module.css";

const fileName = (path) => path.split("/").pop();

/**
 * A grid of downloadable brand files: a preview, the name, and one button per
 * format. PNG leads when there is one; a file with a single format gets the
 * leading button for it.
 *
 *   <AssetGrid items={[
 *     { name: "Copper", preview: "/img/.../Logo.png", png: "/img/.../Logo.png", svg: "/img/.../Logo.svg" },
 *     { name: "Black", ground: "light", preview: "...", png: "...", svg: "..." },
 *     { name: "alUSDb", preview: "/img/.../alUSDb_01.svg", svg: "/img/.../alUSDb_01.svg" },
 *   ]} />
 *
 * `ground` is the plate the preview sits on: "dark" (the default) or "light"
 * for artwork that is itself dark. `wide` gives a full logo more room than a
 * round token mark.
 */
export function AssetGrid({ items = [], wide = false, alt }) {
  return (
    <ul className={`${styles.grid} ${wide ? styles.wide : ""} ${items.length === 2 ? styles.pair : ""}`}>
      {items.map((it) => {
        const formats = [
          it.png && { kind: "PNG", href: it.png },
          it.svg && { kind: "SVG", href: it.svg },
        ].filter(Boolean);
        return (
          <li key={it.name} className={styles.asset}>
            <div className={`${styles.plate} ${it.ground === "light" ? styles.light : ""}`}>
              <img src={it.preview} alt={it.alt || (alt ? `${alt}: ${it.name}` : `${it.name} logo`)} loading="lazy" />
            </div>
            <div className={styles.foot}>
              <span className={styles.name}>{it.name}</span>
              <span className={styles.formats}>
                {formats.map((f, n) => (
                  <ButtonLink
                    key={f.kind}
                    href={f.href}
                    variant="secondary"
                    download={fileName(f.href)}
                    label={`Download ${it.name} as ${f.kind}`}
                  >
                    {f.kind}
                  </ButtonLink>
                ))}
              </span>
            </div>
          </li>
        );
      })}
    </ul>
  );
}

/**
 * Brand color chips. Each chip is painted in its own color, so these values
 * are content, not part of the page's styling.
 *
 *   <Swatches items={[{ name: "Copper", hex: "#F5C09A", rgb: "245 192 154", ink: "dark" }]} />
 *
 * `ink` is the text color that reads on the chip: "dark" or "light".
 */
export function Swatches({ items = [] }) {
  return (
    <ul className={styles.swatches}>
      {items.map((c) => (
        <li
          key={c.name}
          className={`${styles.swatch} ${c.ink === "light" ? styles.inkLight : styles.inkDark}`}
          style={{ backgroundColor: c.hex }}
        >
          <span className={styles.swatchName}>{c.name}</span>
          <span className={styles.swatchValue}>{c.hex}</span>
          <span className={styles.swatchValue}>{c.rgb}</span>
        </li>
      ))}
    </ul>
  );
}

/**
 * Typeface specimens.
 *
 *   <TypeSpecimens items={[{ name: "Montserrat", family: '"Montserrat", sans-serif', role: "Body & UI" }]} />
 */
export function TypeSpecimens({ items = [], sample = "Aa Bb Cc Dd · 0123456789" }) {
  return (
    <ul className={styles.specimens}>
      {items.map((t) => (
        <li key={t.name} className={styles.specimen}>
          <span className={styles.specimenName} style={{ fontFamily: t.family }}>
            {t.name}
          </span>
          <span className={styles.specimenSample} style={{ fontFamily: t.family }}>
            {sample}
          </span>
          <span className={styles.specimenRole}>{t.role}</span>
        </li>
      ))}
    </ul>
  );
}
