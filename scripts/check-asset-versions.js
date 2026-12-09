/* Keep CSS and JS URLs tied to file content.
   Run `node scripts/check-asset-versions.js` to write ?v=<sha256> on every
   /assets/*.css and /assets/*.js reference in HTML.
   CI runs the same script with --check and fails if a hash is missing or stale.
*/
const crypto = require("crypto");
const fs = require("fs");
const path = require("path");

const root = path.join(__dirname, "..");
const check = process.argv.includes("--check");
const attr = /((?:href|src)=["'])(\/assets\/[^"'?\s]+\.(?:css|js))(?:\?v=([0-9a-f]*))?((?:["']))/g;

function walk(dir, found) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name === "node_modules" || entry.name.startsWith(".")) continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full, found);
    else if (entry.name.endsWith(".html")) found.push(full);
  }
  return found;
}

function hashOf(urlPath) {
  const file = path.join(root, urlPath.replace(/^\//, ""));
  if (!fs.existsSync(file)) return null;
  return crypto.createHash("sha256").update(fs.readFileSync(file)).digest("hex").slice(0, 12);
}

const problems = [];
let updates = 0;

for (const page of walk(root, [])) {
  const original = fs.readFileSync(page, "utf8");
  const next = original.replace(attr, (match, before, url, version, after) => {
    const hash = hashOf(url);
    const where = path.relative(root, page);
    if (!hash) {
      problems.push(where + " points at missing " + url);
      return match;
    }
    if (version !== hash) {
      problems.push(where + " " + url + " is " + (version || "unversioned") + ", content is " + hash);
      updates += 1;
    }
    return before + url + "?v=" + hash + after;
  });
  if (!check && next !== original) fs.writeFileSync(page, next);
}

if (check && problems.length) {
  console.error(problems.join("\n"));
  process.exit(1);
}

if (!check) console.log(updates ? "Updated " + updates + " CSS/JS references." : "CSS and JS references already match.");
else console.log("CSS and JS references match their files.");
