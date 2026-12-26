import fs from "node:fs";
import sharp from "sharp";

const block = (width, height, file) =>
  sharp({ create: { width, height, channels: 3, background: "#0f766e" } }).jpeg().toFile(file);

await block(1200, 630, "public/images/cover.jpg");
await block(256, 256, "public/images/me.jpg");

const text = "BT /F1 24 Tf 72 720 Td (Replace this file with your CV) Tj ET";
const objects = [
  "<</Type/Catalog/Pages 2 0 R>>",
  "<</Type/Pages/Kids[3 0 R]/Count 1>>",
  "<</Type/Page/Parent 2 0 R/MediaBox[0 0 612 792]/Contents 4 0 R/Resources<</Font<</F1 5 0 R>>>>>>",
  `<</Length ${text.length}>>\nstream\n${text}\nendstream`,
  "<</Type/Font/Subtype/Type1/BaseFont/Helvetica>>",
];
let pdf = "%PDF-1.4\n";
const offsets = objects.map((body, i) => {
  const offset = pdf.length;
  pdf += `${i + 1} 0 obj\n${body}\nendobj\n`;
  return offset;
});
const xref = pdf.length;
pdf += `xref\n0 6\n0000000000 65535 f \n${offsets.map((o) => `${String(o).padStart(10, "0")} 00000 n \n`).join("")}`;
pdf += `trailer\n<</Size 6/Root 1 0 R>>\nstartxref\n${xref}\n%%EOF\n`;
fs.writeFileSync("public/cv.pdf", pdf);
