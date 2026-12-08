# CV candidates

Five designs, each in English and Turkish, built from one shared content file.

| Design | Source | Engine |
|---|---|---|
| main | `main/cv-{en,tr}.html` | Chromium |
| minimal | `minimal/cv-{en,tr}.html` | Chromium |
| modern | `modern/cv-{en,tr}.html` | Chromium |
| moderncv-banking | `moderncv-banking/cv-{en,tr}.tex` | pdflatex + moderncv |
| moderncv-casual | `moderncv-casual/cv-{en,tr}.tex` | pdflatex + moderncv |

```bash
bun cv-src/build.mjs /tmp/cv-candidates
bun cv-src/verify.mjs /tmp/cv-candidates
bun cv-src/sheet.mjs /tmp/cv-candidates
```

`build.mjs` runs `generate.mjs` first, which rewrites the per-design sources from `content.mjs`. Edit `content.mjs` for text changes, or edit a generated source directly once a design is chosen and delete the generator.

Needs `bun`, `chromium`, `pdflatex` with moderncv and FiraSans, and poppler (`pdfinfo`, `pdftotext`, `pdftoppm`).
