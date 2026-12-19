// Stylesheet for the PDF catalogue, kept as a JS string so build-catalog.mjs can write it
// next to the generated HTML. Light blush/peach palette by client request: no dark fills.
export const css = `
@page { size: A4; margin: 0; }

:root {
  --paper: #fffaf6;
  --tile: #faeae1;
  --blush: #f3d3cc;
  --peach: #f2b896;
  --rose: #c46a6a;
  --ink: #5b3a36;
  --muted: #8c6c66;
}

* { box-sizing: border-box; margin: 0; padding: 0; }

body {
  background: var(--paper);
  color: var(--ink);
  font-family: "Jost", "Segoe UI", sans-serif;
  -webkit-print-color-adjust: exact;
  print-color-adjust: exact;
}

.page {
  position: relative;
  width: 210mm;
  height: 297mm;
  overflow: hidden;
  page-break-after: always;
  background: var(--paper);
  border: 0 solid transparent;
}
.page:last-child { page-break-after: auto; }

/* Thin double frame on every page, the one decorative constant. */
.page::before {
  content: "";
  position: absolute;
  inset: 8mm;
  border: 0.4mm solid var(--blush);
  outline: 0.25mm solid var(--blush);
  outline-offset: 1.2mm;
  pointer-events: none;
}

.om {
  position: absolute;
  top: 12mm;
  left: 0;
  right: 0;
  text-align: center;
  font-family: "Tiro Devanagari Hindi", "Nirmala UI", serif;
  font-size: 12mm;
  line-height: 1;
  color: var(--rose);
}

.page-body {
  position: absolute;
  top: 30mm;
  left: 20mm;
  right: 20mm;
  bottom: 22mm;
}

.page-footer {
  position: absolute;
  left: 20mm;
  right: 20mm;
  bottom: 12mm;
  display: flex;
  justify-content: space-between;
  font-size: 3mm;
  letter-spacing: 0.04em;
  color: var(--muted);
}

/* The website address is a tappable link in the PDF, styled like the text around it. */
.page a {
  color: inherit;
  text-decoration: none;
}

/* ---------- Cover ---------- */

.buti-border {
  position: absolute;
  left: 8mm;
  right: 8mm;
  width: calc(100% - 16mm);
  height: 9mm;
}
.buti-border.top { top: 44mm; }
.buti-border.bottom { bottom: 58mm; }

.ganesh {
  position: absolute;
  top: 12mm;
  right: 14mm;
  width: 24mm;
  height: 26mm;
}
.ganesh svg { width: 100%; height: 100%; }

.cover-centre {
  position: absolute;
  top: 62mm;
  left: 0;
  right: 0;
  text-align: center;
}

.arch {
  position: relative;
  width: 92mm;
  height: 112mm;
  margin: 0 auto;
}
.arch svg { position: absolute; inset: 0; width: 100%; height: 100%; }
.arch .logo {
  position: absolute;
  left: 50%;
  top: 56%;
  width: 62mm;
  transform: translate(-50%, -50%);
}

.cover-kicker {
  margin-top: 9mm;
  font-family: "Cormorant Garamond", serif;
  font-weight: 600;
  font-size: 11mm;
  letter-spacing: 0.06em;
  color: var(--rose);
}
.cover-line { margin-top: 3mm; font-size: 4.2mm; letter-spacing: 0.03em; }
.cover-sub { margin-top: 2mm; font-size: 3.4mm; color: var(--muted); letter-spacing: 0.03em; }

.cover-details {
  position: absolute;
  left: 20mm;
  right: 20mm;
  bottom: 18mm;
  text-align: center;
  font-size: 3.5mm;
  line-height: 1.75;
  color: var(--ink);
}
.cover-name { font-family: "Cormorant Garamond", serif; font-weight: 600; font-size: 5.6mm; }
.cover-whatsapp { font-size: 4.6mm; margin-bottom: 1mm; }
.cover-whatsapp strong { color: var(--rose); font-weight: 500; }

/* ---------- Item list ---------- */

.index-title,
.product-title {
  font-family: "Cormorant Garamond", serif;
  font-weight: 600;
  color: var(--ink);
}
.index-title { font-size: 13mm; text-align: center; }
.index-intro {
  margin: 3mm auto 10mm;
  max-width: 140mm;
  text-align: center;
  font-size: 3.6mm;
  line-height: 1.6;
  color: var(--muted);
}
.index-columns {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 10mm;
  align-items: start;
}
.index-group h2 {
  font-family: "Cormorant Garamond", serif;
  font-weight: 600;
  font-size: 6.5mm;
  color: var(--rose);
  padding-bottom: 2mm;
  margin-bottom: 2mm;
  border-bottom: 0.3mm solid var(--blush);
}
.index-group ol { list-style: none; }
.index-group li {
  display: flex;
  align-items: baseline;
  gap: 2mm;
  padding: 1.6mm 0;
  font-size: 3.9mm;
}
.index-dots { flex: 1; border-bottom: 0.3mm dotted var(--peach); transform: translateY(-1mm); }
.index-page { min-width: 6mm; text-align: right; }
.index-request { font-size: 3.2mm; color: var(--muted); font-style: italic; }

/* ---------- Item pages ---------- */

.product-category {
  text-align: center;
  font-size: 3.2mm;
  letter-spacing: 0.18em;
  text-transform: uppercase;
  color: var(--muted);
}
.product-title {
  margin-top: 1mm;
  text-align: center;
  font-size: 13mm;
  line-height: 1.1;
}
.product-title-long { font-size: 10mm; }
.sizes {
  list-style: none;
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 2.5mm;
  margin-top: 4mm;
}
.sizes li {
  padding: 1.2mm 3.5mm;
  border: 0.3mm solid var(--peach);
  border-radius: 10mm;
  font-size: 3.6mm;
  background: #fff;
}
.sizes .spec { margin-left: 2mm; color: var(--muted); }
.product-description {
  margin: 4mm auto 0;
  max-width: 140mm;
  text-align: center;
  font-size: 3.8mm;
  line-height: 1.55;
  color: var(--muted);
}
.hero {
  display: block;
  width: 100%;
  margin-top: 7mm;
  border-radius: 4mm;
}
.hero-solo { margin-top: 9mm; }
.thumbs {
  display: flex;
  justify-content: center;
  gap: 5mm;
  margin-top: 5mm;
}
.thumbs img { width: 52mm; height: 52mm; border-radius: 4mm; }
`;
