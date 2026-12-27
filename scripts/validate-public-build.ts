import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { allProjects, projects } from "../src/content/projects";

// Inspect only output a visitor can receive. Server modules are expected to
// contain the source notes. Client chunks, HTML and route payloads must not.
const notes = allProjects.flatMap(({ limitation }) => [
  limitation,
  JSON.stringify(limitation).slice(1, -1),
]);
const app = join(".next", "server", "app");
const files = [
  { root: join(".next", "static"), pattern: /\.(js|map|css)$/ },
  { root: app, pattern: /\.(html|rsc|body|txt)$/ },
];

let count = 0;
for (const { root, pattern } of files) {
  for (const entry of readdirSync(root, { recursive: true, withFileTypes: true })) {
    if (!entry.isFile() || !pattern.test(entry.name)) continue;
    const contents = readFileSync(join(entry.parentPath, entry.name), "utf8");
    if (entry.name.endsWith(".html") && entry.name !== "_global-error.html") {
      // A streamed fallback can leave the real main in a hidden segment until JS runs.
      const mains = contents.match(/<main\b[^>]*\bid="main-content"/g);
      if (mains?.length !== 1 || /<div hidden[^>]*>\s*<main\b/.test(contents)) {
        throw new Error(`${entry.name} must serve one visible main without JavaScript.`);
      }
    }
    if (notes.some((note) => contents.includes(note))) {
      throw new Error(
        "A project review note reached public output. Check client imports and props.",
      );
    }
    count++;
  }
}

const routes = readdirSync(join(app, "work")).filter((file) => file.endsWith(".html"));
const expected = new Set(projects.map(({ slug }) => `${slug}.html`));
if (routes.length !== expected.size || routes.some((route) => !expected.has(route))) {
  throw new Error("Built project routes differ from the publication-safe project list.");
}

console.log(
  `Checked ${count} browser files for project review notes and verified ${routes.length} project routes.`,
);
