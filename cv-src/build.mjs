import { execFileSync } from "node:child_process";
import { copyFileSync, mkdirSync, mkdtempSync, readdirSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = dirname(fileURLToPath(import.meta.url));
const out = resolve(process.argv[2] ?? join(root, "dist"));
const run = (cmd, args, opts = {}) => execFileSync(cmd, args, { stdio: "pipe", ...opts });

run("bun", [join(root, "generate.mjs")]);
mkdirSync(out, { recursive: true });
const profile = mkdtempSync(join(tmpdir(), "cv-chromium-"));

const designs = readdirSync(root, { withFileTypes: true })
  .filter((d) => d.isDirectory() && d.name !== "dist")
  .map((d) => d.name);

for (const design of designs) {
  for (const file of readdirSync(join(root, design))) {
    const [, lang, ext] = file.match(/^cv-(\w+)\.(html|tex)$/) ?? [];
    if (!ext) continue;
    const target = join(out, `${design}-${lang}.pdf`);
    if (ext === "html") {
      run("chromium", [
        "--headless",
        "--disable-gpu",
        `--user-data-dir=${profile}`,
        "--no-pdf-header-footer",
        `--print-to-pdf=${target}`,
        `file://${join(root, design, file)}`,
      ]);
    } else {
      const work = mkdtempSync(join(tmpdir(), "cv-tex-"));
      for (let pass = 0; pass < 2; pass++) {
        run("pdflatex", ["-interaction=nonstopmode", "-halt-on-error", `-output-directory=${work}`, file], { cwd: join(root, design) });
      }
      copyFileSync(join(work, file.replace(".tex", ".pdf")), target);
      rmSync(work, { recursive: true });
    }
    console.log(target);
  }
}
rmSync(profile, { recursive: true, force: true });
