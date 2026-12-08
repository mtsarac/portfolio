import { execFileSync } from "node:child_process";
import { readdirSync } from "node:fs";
import { join, resolve } from "node:path";

const dir = resolve(process.argv[2] ?? "cv-src/dist");
const sh = (cmd, args) => execFileSync(cmd, args, { encoding: "utf8" });

const expectedUrls = [
  "mailto:mtsarac03@gmail.com",
  "tel:+905416148690",
  "https://github.com/mtsarac",
  "https://linkedin.com/in/mtsarac",
  "https://msarac.me",
  "https://github.com/mtsarac/backup-platform",
  "https://github.com/mtsarac/kaydetmail-mono",
  "https://github.com/mtsarac/Wanetra",
].sort();

const required = [
  "mtsarac03@gmail.com",
  "Dağıtım",
  "E-Mutabakat",
  "+90 541 614 8690",
  "github.com/mtsarac",
  "linkedin.com/in/mtsarac",
  "msarac.me",
  "Wanetra",
  "Git/GitHub",
];

const forbidden = [/pAMUKKALE/, /000100000/, /\u2014/, /Mtsarac03/, /\(541\)/, /Github\.com/, /Dagitim/, /https?:\/\//];

let failed = 0;
const fail = (file, msg) => {
  failed++;
  console.log(`FAIL ${file}: ${msg}`);
};

for (const file of readdirSync(dir).filter((f) => f.endsWith(".pdf")).sort()) {
  const path = join(dir, file);
  const info = sh("pdfinfo", [path]);
  const pages = Number(info.match(/^Pages:\s+(\d+)/m)[1]);
  const [w, h] = info.match(/^Page size:\s+([\d.]+) x ([\d.]+)/m).slice(1).map(Number);
  if (pages !== 1) fail(file, `${pages} pages`);
  if (Math.abs(w - 595.3) > 1 || Math.abs(h - 841.9) > 1) fail(file, `page size ${w} x ${h}`);

  const text = sh("pdftotext", ["-enc", "UTF-8", path, "-"]);
  for (const r of required) if (!text.includes(r)) fail(file, `missing text ${r}`);
  for (const f of forbidden) if (f.test(text)) fail(file, `forbidden text ${f}`);
  const school = /-(tr|Turkish)\.pdf$/.test(file) ? /PAMUKKALE ÜNİVERSİTESİ|Pamukkale Üniversitesi/ : /PAMUKKALE UNIVERSITY|Pamukkale University/;
  if (!school.test(text)) fail(file, "university name");

  const urls = sh("pdfinfo", ["-url", path])
    .split("\n")
    .filter((l) => /^\s+\d+\s+Annotation/.test(l))
    .map((l) => l.trim().split(/\s+/)[2].replace(/\/$/, ""))
    .sort();
  if (JSON.stringify(urls) !== JSON.stringify(expectedUrls)) fail(file, `links ${urls.join(" ")}`);
  console.log(`${file}: ${pages} page, ${w} x ${h}, ${urls.length} links`);
}

if (failed) process.exit(1);
console.log("all checks passed");
