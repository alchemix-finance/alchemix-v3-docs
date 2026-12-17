/**
 * Gives every body cell of a Markdown table the text of its column header as
 * `data-label`. On a phone, src/css/custom.css stacks a wide table into one
 * block per row and prints each label beside its value, so no column is ever
 * cut off behind a sideways scroll.
 *
 * Runs on the HTML tree of each page (rehype), after Markdown tables become
 * <table> elements. Cells that hold components keep them; only the attribute
 * is added.
 *
 * A cell that mixes text with a link, bold text or a component also gets its
 * content wrapped in one <span class="alx-cell">. The stacked layout is a
 * two-column grid (label, value), and without the wrapper every run of text
 * and every link would become its own grid item and the sentence would break
 * apart. A cell with a single child is left alone, so styles that look for a
 * lone link or button in a cell still match.
 */

const text = (node) =>
  node.type === "text" ? node.value : (node.children || []).map(text).join("");

const children = (node, tag) => (node.children || []).filter((c) => c.type === "element" && c.tagName === tag);

function label(table) {
  const head = children(table, "thead")[0];
  const headRow = head && children(head, "tr")[0];
  if (!headRow) return;
  const names = children(headRow, "th").map((th) => text(th).trim());
  if (!names.some(Boolean)) return;
  for (const body of children(table, "tbody"))
    for (const tr of children(body, "tr"))
      children(tr, "td").forEach((td, i) => {
        if (!names[i]) return;
        td.properties = { ...td.properties, dataLabel: names[i] };
        const kids = (td.children || []).filter((c) => !(c.type === "text" && !c.value.trim()));
        if (kids.length > 1)
          td.children = [{ type: "element", tagName: "span", properties: { className: ["alx-cell"] }, children: td.children }];
      });
}

function walk(node) {
  if (node.type === "element" && node.tagName === "table") label(node);
  for (const c of node.children || []) walk(c);
}

export default function rehypeTableLabels() {
  return (tree) => walk(tree);
}
