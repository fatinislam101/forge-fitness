
import { createServer } from "vite";
import { createElement } from "react";
import { renderToString } from "react-dom/server";
import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const root = process.cwd();

const vite = await createServer({
  configFile: path.resolve(root, "vite.config.ts"),
  server: {
    middlewareMode: true,
  },
  appType: "custom",
  logLevel: "error",
});

try {
  const { default: App } = await vite.ssrLoadModule("/src/App.tsx");

  const renderedHTML = renderToString(createElement(App));

  const htmlPath = path.resolve(root, "dist/index.html");
  let html = await readFile(htmlPath, "utf-8");

  const emptyRoot = '<div id="root"></div>';

  if (!html.includes(emptyRoot)) {
    throw new Error("Could not find the empty React root in index.html");
  }

  html = html.replace(
    emptyRoot,
    `<div id="root">${renderedHTML}</div>`
  );

  await writeFile(htmlPath, html, "utf-8");

  console.log("Homepage pre-rendered successfully!");
} finally {
  await vite.close();
}
