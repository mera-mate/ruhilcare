const fs = require("fs");
const path = require("path");

const root = path.join(__dirname, "..");

function walk(dir, files = []) {
 for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
 const p = path.join(dir, ent.name);
 if (ent.isDirectory() && ent.name !== "node_modules" && ent.name !== "ruhil-care" && ent.name !== "scripts") {
 walk(p, files);
 } else if (ent.isFile() && ent.name.endsWith(".html")) {
 files.push(p);
 }
 }
 return files;
}

const footerReplacement = '<footer id="site-footer" class="site-footer"></footer>';
const footerRe = /<footer[\s\S]*?<\/footer>/i;

for (const file of walk(root)) {
 let html = fs.readFileSync(file, "utf8");
 if (!footerRe.test(html)) continue;
 html = html.replace(footerRe, footerReplacement);

 const rel = path.relative(root, file).replace(/\\/g, "/");
 let depth = 0;
 if (/^pages\/(services|blog)\//.test(rel)) depth = 2;
 else if (/^pages\//.test(rel)) depth = 1;
 const prefix = depth === 2 ? "../../assets/js/" : depth === 1 ? "../assets/js/" : "assets/js/";
 const inject = `<script src="${prefix}site-footer.js"></script>\n `;
 if (!html.includes("site-footer.js")) {
 html = html.replace(
 /<script src="[^"]*main\.js"><\/script>/,
 `${inject}<script src="${prefix}main.js"></script>`
 );
 }
 fs.writeFileSync(file, html);
 console.log("updated", rel);
}
