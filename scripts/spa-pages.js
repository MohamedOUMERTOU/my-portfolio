// Runs after `npm run build` (see "postbuild" in package.json).
//
// GitHub Pages has no SPA rewrites: a direct visit to /my-portfolio/about would get a 404
// status (search engines then skip the page). Writing a copy of index.html for every route
// makes those URLs return 200, and 404.html keeps any other URL working client-side.
const fs = require("fs");
const path = require("path");

// Keep in sync with the <Route> paths in src/App.js
const ROUTES = ["about", "technologies", "projects", "contact"];

const build = path.join(__dirname, "..", "build");
const index = path.join(build, "index.html");

fs.copyFileSync(index, path.join(build, "404.html"));
for (const route of ROUTES) {
  const dir = path.join(build, route);
  fs.mkdirSync(dir, { recursive: true });
  fs.copyFileSync(index, path.join(dir, "index.html"));
}
console.log(`SPA pages written: 404.html, ${ROUTES.map((r) => `${r}/index.html`).join(", ")}`);
