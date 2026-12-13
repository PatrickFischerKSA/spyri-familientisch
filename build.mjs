import { build } from "esbuild";
import { readFileSync, writeFileSync } from "node:fs";
import { createElement } from "react";
import { renderToString } from "react-dom/server";

const read = (name) => readFileSync("src/" + name, "utf8");
const common = { bundle: true, jsx: "automatic", format: "esm" };

// Render the same components at build time and in the browser.
await build({
  ...common,
  entryPoints: ["src/App.jsx"],
  platform: "node",
  packages: "external",
  outfile: "node_modules/.cache/spyri.mjs",
});
const { App } = await import("./node_modules/.cache/spyri.mjs");
const html = read("page.html").replace("<!--app-->", () =>
  renderToString(createElement(App)),
);
await build({
  ...common,
  entryPoints: ["src/main.jsx"],
  minify: true,
  outfile: "assets/app.js",
});
const styles = ["base", "utilities", "theme", "animation", "properties"].map(
  (name) => read(name + ".css"),
);
writeFileSync("assets/styles.css", styles.join("\n"));
writeFileSync("index.html", html);
