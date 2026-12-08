import { execFileSync } from "node:child_process";
import { mkdtempSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";

const dir = resolve(process.argv[2] ?? "cv-src/dist");
const work = mkdtempSync(join(tmpdir(), "cv-sheet-"));

for (const lang of ["en", "tr"]) {
  const files = readdirSync(dir)
    .filter((f) => f.endsWith(`-${lang}.pdf`))
    .sort();
  const cells = files.map((f) => {
    const base = join(work, f.replace(".pdf", ""));
    execFileSync("pdftoppm", ["-r", "110", "-png", "-singlefile", "-f", "1", "-l", "1", join(dir, f), base]);
    return `<figure><img src="file://${base}.png"><figcaption>${f.replace(".pdf", "")}</figcaption></figure>`;
  });
  const html = join(work, `sheet-${lang}.html`);
  writeFileSync(
    html,
    `<!doctype html><meta charset="utf-8"><style>
body{margin:0;background:#888;display:flex;gap:16px;padding:16px;font:14px sans-serif}
figure{margin:0;color:#fff;text-align:center}
img{display:block;width:420px;box-shadow:0 2px 8px #0008}
</style>${cells.join("")}`,
  );
  const width = files.length * 436 + 16;
  execFileSync("chromium", [
    "--headless",
    "--disable-gpu",
    `--user-data-dir=${join(work, "profile")}`,
    `--screenshot=${join(dir, `sheet-${lang}.png`)}`,
    `--window-size=${width},690`,
    `file://${html}`,
  ]);
}
rmSync(work, { recursive: true, force: true });
