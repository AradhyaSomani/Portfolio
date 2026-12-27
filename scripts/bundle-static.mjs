// Bundles the same components into one folder with relative paths (dist-static),
// for previews that are not served from the root of a domain.
import { execFileSync } from "node:child_process";
import { cpSync, mkdirSync, rmSync, writeFileSync } from "node:fs";
import { build } from "esbuild";

const out = "dist-static";
rmSync(out, { recursive: true, force: true });
mkdirSync(out);
cpSync("public", out, { recursive: true });
execFileSync("npx", ["@tailwindcss/cli", "-i", "app/globals.css", "-o", `${out}/site.css`, "--minify"], { stdio: "inherit" });
await build({
  entryPoints: { app: "scripts/static-entry.tsx", fonts: "scripts/fonts.css" },
  bundle: true,
  minify: true,
  outdir: out,
  jsx: "automatic",
  loader: { ".woff2": "file" },
  assetNames: "fonts/[name]",
  define: { "process.env.NODE_ENV": '"production"' },
  alias: { "@": "." },
  target: "es2022",
});
writeFileSync(
  `${out}/index.html`,
  `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>Aradhya Somani</title>
<meta name="claude:search" content="Personal developer portfolio for Aradhya Somani. Visitors explore machine learning, backend and web projects through animated previews, open detailed project views, see which projects used each skill, browse internships, awards and certificates, and copy an email address. Dark charcoal page with violet, cyan and orange, a stretchy oversized name and an interactive 3D lattice sphere.">
<meta name="viewport" content="width=device-width,initial-scale=1">
<link rel="stylesheet" href="fonts.css">
<link rel="stylesheet" href="site.css">
</head>
<body><div id="root"></div><script src="app.js"></script></body>
</html>
`,
);
