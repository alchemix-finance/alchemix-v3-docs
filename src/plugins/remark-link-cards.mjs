// Turns two kinds of plain markdown links into components, so pages stay
// written as ordinary markdown:
//
// 1. The list under "## Learn more" becomes <LearnMore> with one
//    <LearnMoreCard> per item. Each card gets the target's section (from its
//    folder) and a description: the words after the link's en dash if the
//    page gives any, otherwise the target page's own front matter
//    `description`. A link to another site gets the site's name instead.
//
// 2. A paragraph that is nothing but one link ending in "→" becomes
//    <ArrowLink>, a "go there next" link drawn as a button. The "→" is
//    dropped from the text; the component draws its own arrow.
//
// Runs before Docusaurus's own plugins, so links still point at .md files
// here; Docusaurus resolves them afterwards as usual (and still fails the
// build on a broken one).

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import matter from "gray-matter";
import { visit, SKIP } from "unist-util-visit";

const DOCS = fileURLToPath(new URL("../../docs/", import.meta.url));

const INSTANCES = { user: "Users", dev: "Developers", governance: "Governance", projects: "Integrations" };
const USER_SECTIONS = {
  earn: "Earn",
  borrow: "Borrow",
  protocol: "Protocol",
  trust: "Trust & Safety",
  resources: "Resources",
};

const toText = (node) =>
  node.type === "text" || node.type === "inlineCode"
    ? node.value
    : (node.children || []).map(toText).join("");

const attr = (name, value) => ({ type: "mdxJsxAttribute", name, value });

function findDocFile(base) {
  const tries = /\.mdx?$/.test(base)
    ? [base]
    : [`${base}.md`, `${base}.mdx`, path.join(base, "index.md"), path.join(base, "index.mdx"), path.join(base, "intro.md")];
  return tries.find((p) => fs.existsSync(p) && fs.statSync(p).isFile());
}

// The doc file a link points at, or undefined.
function resolveTarget(href, fromFile) {
  const clean = decodeURI(href.split("#")[0]);
  if (!clean) return undefined;
  if (clean.startsWith("/")) {
    const [instance, ...rest] = clean.replace(/^\/|\/$/g, "").split("/");
    if (!INSTANCES[instance]) return undefined;
    return findDocFile(path.join(DOCS, instance, ...rest));
  }
  return findDocFile(path.resolve(path.dirname(fromFile), clean));
}

function sectionOf(file) {
  const [instance, folder] = path.relative(DOCS, file).split(path.sep);
  if (instance === "user" && USER_SECTIONS[folder]) return USER_SECTIONS[folder];
  return INSTANCES[instance];
}

function hostOf(href) {
  try {
    return new URL(href).hostname.replace(/^www\./, "");
  } catch (e) {
    return undefined;
  }
}

// One list item to a card, or null if it is not a plain "[Title](link)" item.
function toCard(item, file) {
  const para = item.children[0];
  if (item.children.length !== 1 || para?.type !== "paragraph") return null;
  const [link, ...after] = para.children;
  if (link?.type !== "link") return null;
  const note = after.map(toText).join("").replace(/^\s*[–—-]\s*/, "").trim();

  const attributes = [];
  if (/^[a-z]+:/i.test(link.url)) {
    const host = hostOf(link.url);
    if (host) attributes.push(attr("section", host));
    attributes.push(attr("external", "true"));
    if (note) attributes.push(attr("description", note));
  } else {
    const target = file.path && resolveTarget(link.url, file.path);
    let description = note;
    if (target) {
      attributes.push(attr("section", sectionOf(target)));
      if (!description) description = matter(fs.readFileSync(target, "utf8")).data.description || "";
    }
    if (description) attributes.push(attr("description", description));
  }
  return { type: "mdxJsxFlowElement", name: "LearnMoreCard", attributes, children: [link] };
}

function learnMore(tree, file) {
  const kids = tree.children;
  const start = kids.findIndex((n) => n.type === "heading" && n.depth === 2 && toText(n).trim() === "Learn more");
  if (start < 0) return;
  for (let i = start + 1; i < kids.length; i++) {
    const node = kids[i];
    if (node.type === "heading" && node.depth <= 2) break;
    if (node.type !== "list" || node.ordered) continue;
    const cards = node.children.map((item) => toCard(item, file));
    if (cards.some((c) => !c)) continue; // leave a list it cannot read as it is
    kids[i] = { type: "mdxJsxFlowElement", name: "LearnMore", attributes: [], children: cards };
  }
}

const ARROW = /\s*→\s*$/;

function endsInArrow(link) {
  const last = link?.type === "link" && link.children[link.children.length - 1];
  return last?.type === "text" && ARROW.test(last.value);
}

function toArrowLink(link) {
  const last = link.children[link.children.length - 1];
  last.value = last.value.replace(ARROW, "");
  return { type: "mdxJsxFlowElement", name: "ArrowLink", attributes: [], children: [link] };
}

function arrowLinks(tree) {
  visit(tree, "paragraph", (node, index, parent) => {
    // A link in a bulleted list stays a list item.
    if (!parent || index === undefined || parent.type === "listItem") return undefined;
    const parts = node.children.filter((c) => !(c.type === "text" && !c.value.trim()));
    // The whole paragraph is the link.
    if (parts.length === 1 && endsInArrow(parts[0])) {
      parent.children[index] = toArrowLink(parts[0]);
      return SKIP;
    }
    // The link closes a paragraph after a full sentence ("... at any time.
    // [Learn more →](...)"): it moves to its own line under the paragraph.
    const link = parts[parts.length - 1];
    const before = parts[parts.length - 2];
    if (parts.length > 1 && endsInArrow(link) && before.type === "text" && /[.!?:]\s*$/.test(before.value)) {
      node.children = node.children.slice(0, node.children.indexOf(link));
      before.value = before.value.replace(/\s+$/, "");
      parent.children.splice(index + 1, 0, toArrowLink(link));
      return [SKIP, index + 2];
    }
    return undefined;
  });
}

// Two or more "→" links in a row ("How MYT works →", then "Live vaults →")
// become one <ArrowLink> holding them all, so they sit side by side as one
// row of buttons instead of a stack of buttons at different widths.
function groupArrowLinks(tree) {
  visit(tree, (node) => {
    if (!Array.isArray(node.children)) return;
    const kids = node.children;
    for (let i = kids.length - 1; i > 0; i--) {
      const a = kids[i - 1];
      const b = kids[i];
      if (a.name === "ArrowLink" && b.name === "ArrowLink") {
        a.children = [...a.children, ...b.children];
        kids.splice(i, 1);
      }
    }
  });
}

export default function remarkLinkCards() {
  return (tree, file) => {
    learnMore(tree, file);
    arrowLinks(tree);
    groupArrowLinks(tree);
  };
}
