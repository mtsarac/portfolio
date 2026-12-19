import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { content, contact } from "./content.mjs";

const root = dirname(fileURLToPath(import.meta.url));

const esc = (s) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

const a = (l, text = l.text) => `<a href="${esc(l.url)}">${esc(text)}</a>`;
const item = (l) => (l.url ? a(l) : esc(l.text));
const ul = (arr) => `<ul>${arr.map((b) => `<li>${esc(b)}</li>`).join("")}</ul>`;
const project = (p) =>
  `<p class="proj"><b>${esc(p.name)}</b> – ${esc(p.desc)}${p.link ? " " + a(p.link) : ""}</p>`;

const page = (c, css, body) =>
  `<!doctype html>
<html lang="${c.lang}">
<head>
<meta charset="utf-8">
<title>${esc(c.pdfTitle)}</title>
<style>
@page { size: A4; margin: 0; }
* { box-sizing: border-box; margin: 0; padding: 0; }
html, body { width: 210mm; height: 297mm; overflow: hidden; }
body { font-family: "Carlito", sans-serif; color: #1a1a1a; }
a { color: inherit; text-decoration: none; }
ul { list-style: none; }
${css}
</style>
</head>
<body>
${body}
</body>
</html>
`;

const skillsHtml = (c) =>
  c.skills
    .map((g) => `<h4>${esc(g.heading)}</h4>${ul(g.items)}`)
    .join("");

const main = (c) =>
  page(
    c,
    `
body { display: flex; font-size: 10.8pt; line-height: 1.32; }
aside { width: 62mm; height: 297mm; background: #dae5f2; padding: 14mm 7mm; }
aside h2 { font-size: 11.5pt; letter-spacing: 0.12em; text-transform: uppercase; margin: 0 0 3mm; }
aside section { margin-bottom: 9mm; }
aside li { margin-bottom: 1.5mm; word-break: break-word; }
aside li a { color: #0b4fa8; text-decoration: underline; }
aside h4 { font-size: 9.6pt; margin: 3mm 0 1.2mm; }
aside .skills li { margin-bottom: 0.8mm; }
main { flex: 1; padding: 12mm 11mm 0 10mm; }
h1 { font-size: 27pt; line-height: 1; font-weight: 700; }
.sub { font-size: 11pt; font-weight: 700; letter-spacing: 0.1em; text-transform: uppercase; margin: 2mm 0 4mm; }
.summary { padding-bottom: 4mm; border-bottom: 0.3mm solid #000; }
main h2 { font-size: 12pt; letter-spacing: 0.12em; text-transform: uppercase; margin: 5mm 0 2mm; }
main .job { margin-bottom: 2.4mm; }
.job h3 { font-size: 10.2pt; }
.edu h3 { font-size: 10.6pt; letter-spacing: 0.05em; text-transform: uppercase; }
.edu .meta { margin-bottom: 0.6mm; }
main ul { margin: 0.6mm 0 0 0; }
main li { padding-left: 4.5mm; position: relative; }
main li::before { content: "•"; position: absolute; left: 0.5mm; }
.proj { margin-bottom: 1.4mm; }
.proj a { color: #0b4fa8; text-decoration: underline; }
.edu { margin-bottom: 2.4mm; }
`,
    `<aside>
<section><h2>${esc(c.headings.contact)}</h2><ul>${contact.map((l) => `<li>${item(l)}</li>`).join("")}</ul></section>
<section class="skills"><h2>${esc(c.headings.skills)}</h2>${skillsHtml(c)}</section>
${c.languages ? `<section><h2>${esc(c.headings.languages)}</h2><ul>${c.languages.map((l) => `<li>${esc(l)}</li>`).join("")}</ul></section>` : ""}
</aside>
<main>
<h1>${esc(c.name)}</h1>
<p class="sub">${esc(c.title)}</p>
<p class="summary">${esc(c.summary)}</p>
<h2>${esc(c.headings.experience)}</h2>
${c.experience.map((e) => `<div class="job"><h3>${esc(e.org)} – ${esc(e.role)} (${esc(e.date)})</h3>${ul(e.bullets)}</div>`).join("")}
<h2>${esc(c.headings.projects)}</h2>
${c.projects.map(project).join("")}
<h2>${esc(c.headings.education)}</h2>
${c.education.map((e) => `<div class="edu"><h3>${esc(e.school)}</h3><p class="meta">${esc(e.date)}${e.meta ? " | " + esc(e.meta) : ""}</p>${ul(e.bullets)}</div>`).join("")}
</main>`,
  );

const minimal = (c) =>
  page(
    c,
    `
body { padding: 13mm 16mm 0; font-size: 10.2pt; line-height: 1.34; }
h1 { font-size: 25pt; font-weight: 400; line-height: 1.1; }
.sub { color: #555; font-size: 11pt; margin-bottom: 3mm; }
.contact { border-top: 0.3mm solid #000; border-bottom: 0.3mm solid #000; padding: 1.6mm 0; font-size: 8.4pt; display: flex; flex-wrap: nowrap; justify-content: space-between; }
.contact a { color: #0b4fa8; text-decoration: underline; }
h2 { font-size: 9pt; letter-spacing: 0.2em; text-transform: uppercase; color: #444; margin: 4.2mm 0 1.6mm; }
.row { display: flex; justify-content: space-between; gap: 4mm; font-weight: 700; }
.row .d { font-weight: 400; color: #555; white-space: nowrap; }
.job, .edu { margin-bottom: 1.8mm; }
li { padding-left: 4mm; position: relative; }
li::before { content: "•"; position: absolute; left: 0.5mm; }
.proj { margin-bottom: 1.2mm; }
.proj a { color: #0b4fa8; text-decoration: underline; white-space: nowrap; }
.skills p { margin-bottom: 0.4mm; }
`,
    `<h1>${esc(c.name)}</h1>
<p class="sub">${esc(c.title)}</p>
<div class="contact">${contact.map((l) => `<span>${item(l)}</span>`).join("")}</div>
<h2>${esc(c.headings.summary)}</h2>
<p>${esc(c.summary)}</p>
<h2>${esc(c.headings.experience)}</h2>
${c.experience.map((e) => `<div class="job"><div class="row"><span>${esc(e.org)} – ${esc(e.role)}</span><span class="d">${esc(e.date)}</span></div>${ul(e.bullets)}</div>`).join("")}
<h2>${esc(c.headings.projects)}</h2>
${c.projects.map(project).join("")}
<h2>${esc(c.headings.education)}</h2>
${c.education.map((e) => `<div class="edu"><div class="row"><span>${esc(e.school)} – ${esc(e.degree)}</span><span class="d">${esc(e.date)}${e.meta ? " | " + esc(e.meta) : ""}</span></div>${ul(e.bullets)}</div>`).join("")}
<h2>${esc(c.headings.skills)}</h2>
<div class="skills">${c.skills.map((g) => `<p>${esc(skillLine(g))}</p>`).join("")}</div>${c.languages ? `<h2>${esc(c.headings.languages)}</h2><p>${esc(c.languages.join(", "))}</p>` : ""}`,
  );

const modern = (c) =>
  page(
    c,
    `
body { display: flex; font-size: 10.2pt; line-height: 1.34; }
aside { width: 58mm; height: 297mm; background: #e6eef8; padding: 14mm 6mm; }
aside h1 { font-size: 20pt; line-height: 1.05; color: #0f2a5c; }
aside .sub { color: #3a5a9a; font-size: 10pt; margin: 2mm 0 6mm; }
aside h2 { font-size: 8.8pt; letter-spacing: 0.18em; text-transform: uppercase; color: #0f2a5c; border-bottom: 0.25mm solid #b9c7dc; padding-bottom: 1mm; margin: 5mm 0 2.5mm; }
aside li { margin-bottom: 1.2mm; font-size: 9pt; word-break: break-word; }
aside li a { color: #0b4fa8; text-decoration: underline; }
aside h4 { font-size: 9pt; margin: 2.5mm 0 1mm; }
aside .skills li { padding-left: 3mm; position: relative; margin-bottom: 0.6mm; }
aside .skills li::before { content: "•"; position: absolute; left: 0; }
main { flex: 1; padding: 12mm 12mm 0 10mm; }
main h2 { font-size: 10.2pt; letter-spacing: 0.15em; text-transform: uppercase; color: #0f2a5c; border-bottom: 0.5mm solid #0f2a5c; padding-bottom: 0.8mm; margin: 0 0 2.2mm; }
main section { margin-bottom: 4.2mm; }
.row { display: flex; justify-content: space-between; gap: 3mm; font-weight: 700; }
.row .d { font-weight: 400; color: #666; white-space: nowrap; }
.job, .edu { margin-bottom: 1.8mm; }
main li { padding-left: 4mm; position: relative; }
main li::before { content: "•"; position: absolute; left: 0.5mm; color: #3a5a9a; }
.proj { margin-bottom: 1.2mm; }
.proj a { color: #0b4fa8; text-decoration: underline; }
.deg { color: #3a5a9a; }
`,
    `<aside>
<h1>${esc(c.name)}</h1>
<p class="sub">${esc(c.title)}</p>
<h2>${esc(c.headings.contact)}</h2>
<ul>${contact.map((l) => `<li>${item(l)}</li>`).join("")}</ul>
<h2>${esc(c.headings.skills)}</h2>
<div class="skills">${skillsHtml(c)}</div>
${c.languages ? `<h2>${esc(c.headings.languages)}</h2><ul>${c.languages.map((l) => `<li>${esc(l)}</li>`).join("")}</ul>` : ""}
</aside>
<main>
<section><h2>${esc(c.headings.summary)}</h2><p>${esc(c.summary)}</p></section>
<section><h2>${esc(c.headings.experience)}</h2>
${c.experience.map((e) => `<div class="job"><div class="row"><span>${esc(e.org)} – ${esc(e.role)}</span><span class="d">${esc(e.date)}</span></div>${ul(e.bullets)}</div>`).join("")}</section>
<section><h2>${esc(c.headings.projects)}</h2>
${c.projects.map(project).join("")}</section>
<section><h2>${esc(c.headings.education)}</h2>
${c.education.map((e) => `<div class="edu"><div class="row"><span>${esc(e.school)}</span><span class="d">${esc(e.date)}</span></div><div class="deg">${esc(e.degree)}${e.meta ? " | " + esc(e.meta) : ""}</div>${ul(e.bullets)}</div>`).join("")}</section>
</main>`,
  );

const skillLine = (g) => g.items.join(g.items[0].includes(":") ? "; " : ", ");

const texMap = {
  "\\": "\\textbackslash{}",
  "~": "\\textasciitilde{}",
  "^": "\\textasciicircum{}",
  "&": "\\&",
  "%": "\\%",
  "$": "\\$",
  "#": "\\#",
  _: "\\_",
  "{": "\\{",
  "}": "\\}",
};
const tex = (s) => s.replace(/[\\~^&%$#_{}]/g, (ch) => texMap[ch]);
const href = (l, text = l.text) => `\\href{${l.url.replace(/[\\%#]/g, (ch) => (ch === "\\" ? "\\\\" : "\\" + ch))}}{${tex(text)}}`;
const texItems = (arr) =>
  `\\begin{itemize}\n${arr.map((b) => `\\item ${tex(b)}`).join("\n")}\n\\end{itemize}`;
const texProject = (p) =>
  `\\cvitem{}{\\textbf{${tex(p.name)}} -- ${tex(p.desc)}${p.link ? " " + href(p.link) : ""}}`;

const moderncv = (c, style, extra) => {
  const [email, phone, github, linkedin, site, place] = contact;
  return `\\documentclass[10pt,a4paper,sans]{moderncv}
\\usepackage[T1]{fontenc}
\\usepackage[utf8]{inputenc}
\\usepackage[sfdefault]{FiraSans}
\\moderncvstyle{${style}}
\\moderncvcolor{blue}
\\renewcommand*{\\namefont}{\\fontsize{22}{24}\\mdseries\\upshape}
\\usepackage[${extra.geometry}]{geometry}
\\setlength{\\hintscolumnwidth}{${extra.hints}}
\\AtEndPreamble{\\hypersetup{colorlinks=true,urlcolor=color1,linkcolor=color1,pdftitle={${tex(c.pdfTitle)}},pdfauthor={${tex(c.name)}}}}
\\name{Muhammet}{Saraç}
\\title{${tex(c.title)}}
\\address{${tex(place.text)}}{}
\\phone[mobile]{${tex(phone.text)}}
\\email{${tex(email.text)}}
\\extrainfo{${href(github)} \\textbar{} ${href(linkedin)} \\textbar{} ${href(site)}}
\\nopagenumbers{}
\\begin{document}
\\makecvtitle
\\vspace{-4mm}
\\section{${tex(c.headings.summary)}}
\\cvitem{}{${tex(c.summary)}}
\\section{${tex(c.headings.experience)}}
${c.experience.map((e) => `\\cventry{${tex(e.date)}}{${tex(e.role)}}{${tex(e.org)}}{}{}{${texItems(e.bullets)}}`).join("\n")}
\\section{${tex(c.headings.projects)}}
${c.projects.map(texProject).join("\n")}
\\section{${tex(c.headings.education)}}
${c.education.map((e) => `\\cventry{${tex(e.date)}}{${tex(e.degree)}}{${tex(e.school)}}{}{${tex(e.meta ?? "")}}{${texItems(e.bullets)}}`).join("\n")}
\\section{${tex(c.headings.skills)}}
${c.skills.map((g) => `\\cvitem{${tex(g.heading)}}{${tex(skillLine(g))}}`).join("\n")}
${c.languages ? `\\cvitem{${tex(c.headings.languages)}}{${tex(c.languages.join(", "))}}` : ""}
\\end{document}
`;
};

const designs = {
  "archive/main": { ext: "html", fn: main },
  "archive/minimal": { ext: "html", fn: minimal },
  modern: { ext: "html", fn: modern },
  "archive/moderncv-banking": { ext: "tex", fn: (c) => moderncv(c, "banking", { geometry: "scale=0.92", hints: "28mm" }) },
  "archive/moderncv-casual": { ext: "tex", fn: (c) => moderncv(c, "casual", { geometry: "left=16mm,right=16mm,top=10mm,bottom=26mm,footskip=12mm", hints: "28mm" }) },
};

for (const [name, d] of Object.entries(designs)) {
  mkdirSync(join(root, name), { recursive: true });
  for (const lang of Object.keys(content)) {
    writeFileSync(join(root, name, `cv-${lang}.${d.ext}`), d.fn(content[lang]));
  }
}
