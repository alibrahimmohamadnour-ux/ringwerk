// Macht aus dem Build in dist-share/ eine Version mit RELATIVEN Pfaden,
// damit sie als Claude-Artifact (Teilen-Link) funktioniert.
// Aufruf: npm run share
import { readdirSync, readFileSync, writeFileSync, statSync, rmSync, renameSync, existsSync } from "node:fs";
import { join, relative, sep } from "node:path";

const root = "dist-share";

// Namen mit "_" am Anfang sind beim Artifact-Server reserviert
if (existsSync(join(root, "_astro"))) renameSync(join(root, "_astro"), join(root, "assets"));

const walk = (dir) =>
  readdirSync(dir).flatMap((f) => {
    const p = join(dir, f);
    return statSync(p).isDirectory() ? walk(p) : [p];
  });

// Nicht nötig im Artifact
for (const f of ["404.html", "sitemap.xml", "robots.txt"]) rmSync(join(root, f), { force: true });

const pageTarget = (path) => {
  // "/" -> index.html, "/preise" -> preise/index.html, Dateien (mit Punkt) bleiben
  const clean = path.replace(/^\//, "").replace(/\/$/, "");
  if (!clean) return "index.html";
  if (/\.[a-z0-9]+$/i.test(clean)) return clean;
  return `${clean}/index.html`;
};

for (const file of walk(root)) {
  const rel = relative(root, file).split(sep).join("/");
  const depth = rel.split("/").length - 1;
  const up = depth ? "../".repeat(depth) : "./";

  if (file.endsWith(".html")) {
    let html = readFileSync(file, "utf8").replaceAll("/_astro/", "/assets/");
    html = html.replace(/<link rel="sitemap"[^>]*>/g, "");
    // href="/..." und src="/..." (nicht "//")
    html = html.replace(/(href|src)="\/(?!\/)([^"#?]*)([#?][^"]*)?"/g, (_, attr, path, rest = "") =>
      `${attr}="${up}${pageTarget("/" + path)}${rest}"`,
    );
    // srcset-Einträge
    html = html.replace(/srcset="([^"]*)"/g, (_, set) => `srcset="${set.replace(/(^|,\s*)\/(?!\/)/g, `$1${up}`)}"`);
    // url(/fonts/...) in eingebettetem CSS
    html = html.replace(/url\(\/(?!\/)/g, `url(${up}`);
    // Suchbeschreibung für das Artifact
    if (rel === "index.html" && !html.includes('name="claude:search"')) {
      html = html.replace(
        "</title>",
        '</title><meta name="claude:search" content="Website eines fiktiven Boxgyms in Köln mit dunklem Design, roten Akzenten und Fotos von Boxhandschuhen, Sandsäcken und einem Boxring. Besucher sehen Trainingsplan, Beispielpreise, Trainer-Platzhalter und ein Demo-Formular für ein Probetraining. Beispielprojekt, alle Angaben sind Platzhalter.">',
      );
    }
    writeFileSync(file, html);
  } else if (file.endsWith(".css")) {
    const css = readFileSync(file, "utf8").replace(/url\(\/(?!\/)/g, `url(${up}`);
    writeFileSync(file, css);
  }
}

const left = walk(root).filter((f) => /\.(html|css)$/.test(f)).filter((f) => /(href|src|srcset)="\/[^/]|url\(\/[^/]/.test(readFileSync(f, "utf8")));
console.log("Dateien:", walk(root).length, "| noch absolute Pfade in:", left.length ? left : "keine");
console.log("AVIF-Dateien:", walk(root).filter((f) => f.endsWith(".avif")).length);
