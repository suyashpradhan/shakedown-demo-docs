// Builds the docs site into site/: each docs/*.md page as HTML, and the
// package as the tarball the install instructions point to. No dependencies:
// a small Markdown subset is enough for these pages.
//
//   SITE_URL=http://localhost:4000 node scripts/build.mjs

import { execFileSync } from "node:child_process";
import { mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { basename, join } from "node:path";

const root = new URL("..", import.meta.url).pathname;
const site = join(root, "site");
const siteUrl = (process.env.SITE_URL ?? "http://localhost:4000").replace(/\/$/, "");

const escape = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const inline = (s) =>
  escape(s)
    .replace(/`([^`]+)`/g, "<code>$1</code>")
    .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")
    .replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2">$1</a>');

function toHtml(markdown) {
  const out = [];
  const lines = markdown.split("\n");
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    if (line.startsWith("```")) {
      const lang = line.slice(3).trim();
      const code = [];
      while (++i < lines.length && !lines[i].startsWith("```")) code.push(lines[i]);
      out.push(`<pre><code class="language-${lang}">${escape(code.join("\n"))}</code></pre>`);
    } else if (/^#{1,3} /.test(line)) {
      const level = line.indexOf(" ");
      out.push(`<h${level}>${inline(line.slice(level + 1))}</h${level}>`);
    } else if (line.startsWith("|")) {
      const rows = [];
      for (; i < lines.length && lines[i].startsWith("|"); i++) rows.push(lines[i]);
      i--;
      const cells = (row) => row.slice(1, -1).split("|").map((c) => c.trim());
      const [head, , ...body] = rows;
      out.push(
        `<table><tr>${cells(head).map((c) => `<th>${inline(c)}</th>`).join("")}</tr>${body
          .map((r) => `<tr>${cells(r).map((c) => `<td>${inline(c)}</td>`).join("")}</tr>`)
          .join("")}</table>`,
      );
    } else if (line.startsWith("- ")) {
      const items = [];
      for (; i < lines.length && lines[i].startsWith("- "); i++) items.push(lines[i].slice(2));
      i--;
      out.push(`<ul>${items.map((t) => `<li>${inline(t)}</li>`).join("")}</ul>`);
    } else if (line.trim() !== "") {
      out.push(`<p>${inline(line)}</p>`);
    }
  }
  return out.join("\n");
}

rmSync(site, { recursive: true, force: true });
mkdirSync(site);
const pages = readdirSync(join(root, "docs")).filter((f) => f.endsWith(".md")).sort();
const nav = pages
  .map((f) => basename(f, ".md"))
  .map((name) => `<a href="${name}.html">${name === "index" ? "Start" : name[0].toUpperCase() + name.slice(1)}</a>`)
  .join(" · ");
for (const file of pages) {
  const markdown = readFileSync(join(root, "docs", file), "utf8").replaceAll("{{SITE_URL}}", siteUrl);
  const title = markdown.match(/^# (.+)$/m)?.[1] ?? "Docs";
  writeFileSync(
    join(site, `${basename(file, ".md")}.html`),
    `<!doctype html>\n<html lang="en"><head><meta charset="utf-8"><title>${escape(title)} · Shakedown Demo UI</title></head>\n<body><nav>${nav}</nav><main>\n${toHtml(markdown)}\n</main></body></html>\n`,
  );
}
execFileSync("npm", ["pack", "--pack-destination", site, "--silent"], {
  cwd: join(root, "package"),
  stdio: ["ignore", "ignore", "inherit"],
});
console.log(`Built ${pages.length} pages and the package into site/ for ${siteUrl}`);
