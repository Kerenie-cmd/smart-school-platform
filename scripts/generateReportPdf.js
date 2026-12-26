// Generates docs/TECHNICAL_REPORT.pdf from docs/TECHNICAL_REPORT.md.
// Uses only Node.js built-ins, so the report can be rebuilt after any edit.
// Run: node scripts/generateReportPdf.js

const fs = require("fs");
const path = require("path");

const ROOT = path.join(__dirname, "..");
const SOURCE = path.join(ROOT, "docs", "TECHNICAL_REPORT.md");
const OUTPUT = path.join(ROOT, "docs", "TECHNICAL_REPORT.pdf");

const PAGE_WIDTH = 595;
const PAGE_HEIGHT = 842;
const LEFT = 48;
const RIGHT = 547;
const TOP = 796;
const BOTTOM = 58;

// Standard Helvetica Type1 fonts only support WinAnsi characters; map the
// few typographic symbols used in Markdown to safe ASCII equivalents.
function ascii(text) {
  return String(text)
    .replace(/\*\*|`|_/g, "")
    .replace(/&mdash;|—/g, "-")
    .replace(/&rarr;|→/g, "->")
    .replace(/&bull;|•/g, "*")
    .replace(/&apos;/g, "'")
    .replace(/&copy;/g, "(c)")
    .replace(/×/g, "x")
    .replace(/≥/g, ">=")
    .replace(/≤/g, "<=")
    .replace(/[^\x20-\x7E]/g, "?");
}

function pdfText(text) {
  return ascii(text).replace(/\\/g, "\\\\").replace(/\(/g, "\\(").replace(/\)/g, "\\)");
}

function wrapText(text, maxChars) {
  const words = text.split(/\s+/);
  const lines = [];
  let line = "";
  for (const word of words) {
    if ((line + " " + word).trim().length > maxChars) {
      if (line) lines.push(line);
      line = word;
    } else {
      line = (line + " " + word).trim();
    }
  }
  if (line) lines.push(line);
  return lines.length ? lines : [""];
}

const pages = [];
let commands = [];
let y = TOP;

function newPage() {
  if (commands.length) pages.push(commands);
  commands = [];
  y = TOP;
}

function ensureSpace(height) {
  if (y - height < BOTTOM) newPage();
}

function line(text, { font = "F1", size = 9.5, indent = LEFT, color = null, gap = 0 } = {}) {
  ensureSpace(size + 6 + gap);
  if (color) commands.push(`${color} rg`);
  commands.push(`BT /${font} ${size} Tf ${indent} ${y} Td (${pdfText(text)}) Tj ET`);
  if (color) commands.push("0 0 0 rg");
  y -= size + 5 + gap;
}

function rule() {
  ensureSpace(14);
  y -= 3;
  commands.push(`0.75 w 0.75 0.78 0.82 RG ${LEFT} ${y} m ${RIGHT} ${y} l S`);
  commands.push("0 0 0 RG");
  y -= 10;
}

function parseTableRow(markdownLine) {
  return markdownLine
    .trim()
    .replace(/^\|/, "")
    .replace(/\|$/, "")
    .split("|")
    .map((cell) => cell.trim())
    .filter((cell, index, all) => !(index === all.length - 1 && cell === ""));
}

const markdown = fs.readFileSync(SOURCE, "utf8").replace(/\r\n/g, "\n");
const lines = markdown.split("\n");
let inCodeBlock = false;
let inTable = false;
let firstHeadingSeen = false;

for (const raw of lines) {
  const text = raw.trim();

  if (text.startsWith("```")) {
    inCodeBlock = !inCodeBlock;
    if (inCodeBlock) y -= 2;
    continue;
  }

  if (inCodeBlock) {
    line(raw, { font: "F3", size: 8.5, indent: LEFT + 10, gap: -1 });
    continue;
  }

  if (!text) {
    if (inTable) {
      inTable = false;
      y -= 4;
    } else {
      y -= 4;
    }
    continue;
  }

  if (text === "---") {
    rule();
    continue;
  }

  if (text.startsWith("|")) {
    const cells = parseTableRow(text);
    if (cells.every((cell) => /^:?-{2,}:?$/.test(cell))) continue;
    inTable = true;
    const rendered = cells.join("   |   ");
    for (const wrapped of wrapText(rendered, 96)) {
      line(wrapped, { font: "F1", size: 8.5, indent: LEFT + 4, gap: -1 });
    }
    continue;
  }

  const heading = text.match(/^(#{1,3})\s+(.*)$/);
  if (heading) {
    const level = heading[1].length;
    const content = ascii(heading[2]);
    if (level === 1) {
      if (firstHeadingSeen) newPage();
      firstHeadingSeen = true;
      for (const wrapped of wrapText(content, 52)) {
        line(wrapped, { font: "F2", size: 19, indent: LEFT, gap: 3 });
      }
      y -= 6;
      rule();
    } else if (level === 2) {
      ensureSpace(30);
      y -= 7;
      for (const wrapped of wrapText(content, 68)) {
        line(wrapped, { font: "F2", size: 13, indent: LEFT, gap: 2 });
      }
      y -= 2;
    } else {
      ensureSpace(24);
      y -= 3;
      for (const wrapped of wrapText(content, 78)) {
        line(wrapped, { font: "F2", size: 10.5, indent: LEFT, gap: 1 });
      }
    }
    continue;
  }

  const bullet = text.match(/^[-*]\s+(.*)$/);
  const numbered = text.match(/^\d+\.\s+(.*)$/);
  if (bullet || numbered) {
    const content = (bullet || numbered)[1];
    const marker = bullet ? "- " : `${numbered ? text.match(/^\d+\./)[0] : ""} `;
    const wrapped = wrapText(content, 88);
    wrapped.forEach((part, index) => {
      line(index === 0 ? marker + part : part, {
        size: 9.5,
        indent: LEFT + (index === 0 ? 6 : 20),
        gap: -1,
      });
    });
    continue;
  }

  for (const wrapped of wrapText(text, 94)) {
    line(wrapped, { size: 9.5, indent: LEFT, gap: 0 });
  }
}

if (commands.length) pages.push(commands);

// Add a running header (pages 2+) and page numbers to every page.
const pageCount = pages.length;
const decoratedPages = pages.map((cmds, index) => {
  const header =
    index > 0
      ? [
          "0.35 0.35 0.4 rg",
          `BT /F1 8 Tf ${LEFT} ${PAGE_HEIGHT - 34} Td (Smart School Platform - Technical Report) Tj ET`,
          `0.75 w 0.85 0.87 0.9 RG ${LEFT} ${PAGE_HEIGHT - 42} m ${RIGHT} ${PAGE_HEIGHT - 42} l S`,
          "0 0 0 rg",
        ]
      : [];
  const footer = [
    "0.4 0.4 0.45 rg",
    `BT /F1 8 Tf ${LEFT} 32 Td (World Mission High School | L5 Software Development | 2026) Tj ET`,
    `BT /F1 8 Tf 505 32 Td (Page ${index + 1} of ${pageCount}) Tj ET`,
    "0 0 0 rg",
  ];
  return header.concat(cmds, footer).join("\n") + "\n";
});

// Assemble a valid PDF 1.4 file with one content stream per page.
const fontF1 = 3 + pageCount;
const fontF2 = 4 + pageCount;
const fontF3 = 5 + pageCount;
const contentStart = 6 + pageCount;

const objects = [
  "<< /Type /Catalog /Pages 2 0 R >>",
  `<< /Type /Pages /Kids [${Array.from({ length: pageCount }, (_, i) => `${3 + i} 0 R`).join(" ")}] /Count ${pageCount} >>`,
];

for (let i = 0; i < pageCount; i++) {
  objects.push(
    `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${PAGE_WIDTH} ${PAGE_HEIGHT}] ` +
      `/Resources << /Font << /F1 ${fontF1} 0 R /F2 ${fontF2} 0 R /F3 ${fontF3} 0 R >> >> ` +
      `/Contents ${contentStart + i} 0 R >>`
  );
}

objects.push("<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>");
objects.push("<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>");
objects.push("<< /Type /Font /Subtype /Type1 /BaseFont /Courier >>");

for (const stream of decoratedPages) {
  objects.push(`<< /Length ${Buffer.byteLength(stream, "ascii")} >>\nstream\n${stream}endstream`);
}

let pdf = "%PDF-1.4\n";
const offsets = [0];
objects.forEach((body, index) => {
  offsets.push(Buffer.byteLength(pdf, "ascii"));
  pdf += `${index + 1} 0 obj\n${body}\nendobj\n`;
});

const xrefOffset = Buffer.byteLength(pdf, "ascii");
pdf += `xref\n0 ${objects.length + 1}\n0000000000 65535 f \n`;
for (let i = 1; i <= objects.length; i++) {
  pdf += `${String(offsets[i]).padStart(10, "0")} 00000 n \n`;
}
pdf += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF\n`;

fs.writeFileSync(OUTPUT, Buffer.from(pdf, "ascii"));
console.log(`Created ${path.relative(process.cwd(), OUTPUT)} (${pageCount} pages)`);
