// ============================================================================
// PURE-JS GENUINE OOXML (.docx) GENERATOR — STRICT MONOCHROME (#000000)
// Produces a real, fully editable Microsoft Word .docx with Iraqi academic
// cover page + linked Gemini/ChatGPT report body, zero font colors.
// ============================================================================

const CRC_TABLE = (() => {
  const t = new Uint32Array(256);
  for (let i = 0; i < 256; i++) {
    let c = i;
    for (let k = 0; k < 8; k++) c = (c & 1) ? (0xedb88320 ^ (c >>> 1)) : (c >>> 1);
    t[i] = c >>> 0;
  }
  return t;
})();

function crc32(bytes) {
  let c = 0xffffffff;
  for (let i = 0; i < bytes.length; i++) c = CRC_TABLE[(c ^ bytes[i]) & 0xff] ^ (c >>> 8);
  return (c ^ 0xffffffff) >>> 0;
}

function buildZipBlob(entries) {
  const enc = new TextEncoder();
  const parts = [];
  const central = [];
  let offset = 0;

  for (const entry of entries) {
    const nameBytes = enc.encode(entry.name);
    const dataBytes = entry.data instanceof Uint8Array ? entry.data : enc.encode(entry.data);
    const crc = crc32(dataBytes);
    const size = dataBytes.length;

    const local = new Uint8Array(30 + nameBytes.length);
    const lv = new DataView(local.buffer);
    lv.setUint32(0, 0x04034b50, true);
    lv.setUint16(4, 20, true);
    lv.setUint16(6, 0x0800, true); // UTF-8 filename flag
    lv.setUint16(8, 0, true); // STORE
    lv.setUint16(10, 0, true);
    lv.setUint16(12, 0, true);
    lv.setUint32(14, crc, true);
    lv.setUint32(18, size, true);
    lv.setUint32(22, size, true);
    lv.setUint16(26, nameBytes.length, true);
    lv.setUint16(28, 0, true);
    local.set(nameBytes, 30);

    parts.push(local, dataBytes);

    const cd = new Uint8Array(46 + nameBytes.length);
    const cv = new DataView(cd.buffer);
    cv.setUint32(0, 0x02014b50, true);
    cv.setUint16(4, 20, true);
    cv.setUint16(6, 20, true);
    cv.setUint16(8, 0x0800, true);
    cv.setUint16(10, 0, true);
    cv.setUint16(12, 0, true);
    cv.setUint16(14, 0, true);
    cv.setUint32(16, crc, true);
    cv.setUint32(20, size, true);
    cv.setUint32(24, size, true);
    cv.setUint16(28, nameBytes.length, true);
    cv.setUint16(30, 0, true);
    cv.setUint16(32, 0, true);
    cv.setUint16(34, 0, true);
    cv.setUint16(36, 0, true);
    cv.setUint32(38, 0, true);
    cv.setUint32(42, offset, true);
    cd.set(nameBytes, 46);

    central.push(cd);
    offset += local.length + dataBytes.length;
  }

  let cdSize = 0;
  for (const cd of central) cdSize += cd.length;

  const eocd = new Uint8Array(22);
  const ev = new DataView(eocd.buffer);
  ev.setUint32(0, 0x06054b50, true);
  ev.setUint16(4, 0, true);
  ev.setUint16(6, 0, true);
  ev.setUint16(8, entries.length, true);
  ev.setUint16(10, entries.length, true);
  ev.setUint32(12, cdSize, true);
  ev.setUint32(16, offset, true);
  ev.setUint16(20, 0, true);

  return new Blob([...parts, ...central, eocd], {
    type: "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  });
}

function xmlEsc(str) {
  return String(str ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

function getDocxFontName(fontChoice) {
  if (fontChoice === "ibm") return "Arial";
  if (fontChoice === "cairo") return "Calibri";
  return "Traditional Arabic";
}

function buildRun(text, { sizePt = 14, bold = false, underline = false, rtl = true, font = "Traditional Arabic" } = {}) {
  const halfPt = Math.round(sizePt * 2);
  const rPr = [
    `<w:rFonts w:ascii="${xmlEsc(font)}" w:hAnsi="${xmlEsc(font)}" w:cs="${xmlEsc(font)}"/>`,
    bold ? `<w:b/><w:bCs/>` : "",
    underline ? `<w:u w:val="single" w:color="000000"/>` : "",
    `<w:color w:val="000000"/>`,
    `<w:sz w:val="${halfPt}"/><w:szCs w:val="${halfPt}"/>`,
    rtl ? `<w:rtl/>` : "",
  ].join("");
  return `<w:r><w:rPr>${rPr}</w:rPr><w:t xml:space="preserve">${xmlEsc(text)}</w:t></w:r>`;
}

function buildInlineRuns(text, opts) {
  const str = String(text ?? "");
  const parts = str.split(/(\*\*[^*]+\*\*)/g).filter(Boolean);
  if (!parts.length) return buildRun("", opts);
  return parts.map((part) => {
    if (part.startsWith("**") && part.endsWith("**") && part.length > 4) {
      return buildRun(part.slice(2, -2), { ...opts, bold: true });
    }
    return buildRun(part, opts);
  }).join("");
}

function buildParagraph(runsXml, {
  align = "right",
  rtl = true,
  before = 0,
  after = 120,
  line = 340,
  indentRight = 0,
  borderBottom = false,
  borderRight = false,
  keepNext = false,
} = {}) {
  const jcMap = { right: "right", left: "left", center: "center", justify: "both" };
  const pBdr = (borderBottom || borderRight)
    ? `<w:pBdr>${
      borderBottom ? `<w:bottom w:val="single" w:sz="6" w:space="4" w:color="000000"/>` : ""
    }${
      borderRight ? `<w:right w:val="single" w:sz="16" w:space="8" w:color="000000"/>` : ""
    }</w:pBdr>`
    : "";
  const pPr = [
    rtl ? `<w:bidi/>` : "",
    `<w:jc w:val="${jcMap[align] || "right"}"/>`,
    `<w:spacing w:before="${before}" w:after="${after}" w:line="${line}" w:lineRule="auto"/>`,
    indentRight ? `<w:ind w:right="${indentRight}"/>` : "",
    pBdr,
    keepNext ? `<w:keepNext/>` : "",
  ].join("");
  return `<w:p><w:pPr>${pPr}</w:pPr>${runsXml}</w:p>`;
}

async function normalizeLogoPng(dataUrl, grayscale) {
  if (!dataUrl) return null;
  try {
    const img = await new Promise((resolve, reject) => {
      const el = new Image();
      el.onload = () => resolve(el);
      el.onerror = reject;
      el.src = dataUrl;
    });
    const maxDim = 420;
    const scale = Math.min(1, maxDim / Math.max(img.naturalWidth || 1, img.naturalHeight || 1));
    const w = Math.max(1, Math.round((img.naturalWidth || 200) * scale));
    const h = Math.max(1, Math.round((img.naturalHeight || 200) * scale));
    const canvas = document.createElement("canvas");
    canvas.width = w;
    canvas.height = h;
    const ctx = canvas.getContext("2d");
    if (grayscale) ctx.filter = "grayscale(100%) contrast(1.15)";
    ctx.drawImage(img, 0, 0, w, h);
    const pngDataUrl = canvas.toDataURL("image/png");
    const base64 = pngDataUrl.split(",")[1];
    const bin = atob(base64);
    const bytes = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
    return { bytes, widthPx: w, heightPx: h };
  } catch {
    return null;
  }
}

function buildLogoDrawing(rId, widthPx, heightPx) {
  // Fit logo cleanly inside ~30mm x 30mm box (1mm = 36000 EMU)
  const maxEmu = 30 * 36000;
  const ratio = Math.min(maxEmu / Math.max(1, widthPx), maxEmu / Math.max(1, heightPx));
  const cx = Math.round(widthPx * ratio);
  const cy = Math.round(heightPx * ratio);
  return `<w:r><w:drawing>
    <wp:inline distT="0" distB="0" distL="0" distR="0"
      xmlns:wp="http://schemas.openxmlformats.org/drawingml/2006/wordprocessingDrawing">
      <wp:extent cx="${cx}" cy="${cy}"/>
      <wp:docPr id="1" name="UniversityLogo"/>
      <a:graphic xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main">
        <a:graphicData uri="http://schemas.openxmlformats.org/drawingml/2006/picture">
          <pic:pic xmlns:pic="http://schemas.openxmlformats.org/drawingml/2006/picture">
            <pic:nvPicPr>
              <pic:cNvPr id="0" name="logo.png"/>
              <pic:cNvPicPr/>
            </pic:nvPicPr>
            <pic:blipFill>
              <a:blip r:embed="${rId}" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"/>
              <a:stretch><a:fillRect/></a:stretch>
            </pic:blipFill>
            <pic:spPr>
              <a:xfrm><a:off x="0" y="0"/><a:ext cx="${cx}" cy="${cy}"/></a:xfrm>
              <a:prstGeom prst="rect"><a:avLst/></a:prstGeom>
            </pic:spPr>
          </pic:pic>
        </a:graphicData>
      </a:graphic>
    </wp:inline>
  </w:drawing></w:r>`;
}

function buildBodyTable(rows, font, bodySizePt) {
  if (!rows || !rows.length) return "";
  const trXml = rows.map((cells, rIdx) => {
    const isHeader = rIdx === 0;
    const tcXml = cells.map((cell) => `
      <w:tc>
        <w:tcPr>
          <w:tcBorders>
            <w:top w:val="single" w:sz="6" w:space="0" w:color="000000"/>
            <w:left w:val="single" w:sz="6" w:space="0" w:color="000000"/>
            <w:bottom w:val="single" w:sz="6" w:space="0" w:color="000000"/>
            <w:right w:val="single" w:sz="6" w:space="0" w:color="000000"/>
          </w:tcBorders>
          <w:tcMar>
            <w:top w:w="80" w:type="dxa"/><w:bottom w:w="80" w:type="dxa"/>
            <w:left w:w="120" w:type="dxa"/><w:right w:w="120" w:type="dxa"/>
          </w:tcMar>
        </w:tcPr>
        ${buildParagraph(buildInlineRuns(cell, { sizePt: Math.max(11, bodySizePt - 1), bold: isHeader, font }), {
          align: "right",
          before: 20,
          after: 20,
          line: 280,
        })}
      </w:tc>`).join("");
    return `<w:tr>${tcXml}</w:tr>`;
  }).join("");

  return `<w:tbl>
    <w:tblPr>
      <w:bidiVisual/>
      <w:tblW w:w="9200" w:type="dxa"/>
      <w:tblBorders>
        <w:top w:val="single" w:sz="6" w:space="0" w:color="000000"/>
        <w:left w:val="single" w:sz="6" w:space="0" w:color="000000"/>
        <w:bottom w:val="single" w:sz="6" w:space="0" w:color="000000"/>
        <w:right w:val="single" w:sz="6" w:space="0" w:color="000000"/>
        <w:insideH w:val="single" w:sz="4" w:space="0" w:color="000000"/>
        <w:insideV w:val="single" w:sz="4" w:space="0" w:color="000000"/>
      </w:tblBorders>
    </w:tblPr>
    ${trXml}
  </w:tbl>`;
}

export async function generateReportDocxBlob(draft, blocks) {
  const font = getDocxFontName(draft.fontFamily);
  const bodySizePt = Number(draft.fontSizePt) || 14;
  const logoSrc = draft.logoMode === "none" ? "" : (draft.logoDataUrl || "./assets/tikrit-logo.webp");
  const logoPng = logoSrc
    ? await normalizeLogoPng(logoSrc, false)
    : null;

  const boxBorder = draft.showHeaderBox
    ? `<w:tcBorders>
        <w:top w:val="single" w:sz="12" w:space="0" w:color="000000"/>
        <w:left w:val="single" w:sz="12" w:space="0" w:color="000000"/>
        <w:bottom w:val="single" w:sz="12" w:space="0" w:color="000000"/>
        <w:right w:val="single" w:sz="12" w:space="0" w:color="000000"/>
      </w:tcBorders>`
    : `<w:tcBorders>
        <w:top w:val="none"/><w:left w:val="none"/><w:bottom w:val="none"/><w:right w:val="none"/>
      </w:tcBorders>`;

  const ministryLines = [draft.ministry, draft.universityCollege, draft.department].filter((l) => String(l || "").trim());
  const ministryCellParagraphs = ministryLines.length
    ? ministryLines.map((line) =>
      buildParagraph(buildRun(line, { sizePt: 13.5, bold: true, font }), {
        align: "center",
        before: 40,
        after: 40,
        line: 290,
      })
    ).join("")
    : buildParagraph(buildRun("", { sizePt: 13.5, font }), { align: "center" });

  const logoCellParagraph = logoPng
    ? buildParagraph(buildLogoDrawing("rIdLogo", logoPng.widthPx, logoPng.heightPx), {
      align: "center",
      rtl: false,
      before: 0,
      after: 0,
      line: 240,
    })
    : buildParagraph(buildRun("", { sizePt: 12, font }), { align: "center" });

  // Cover Page Top Row (RTL table: first cell is RIGHT, second cell is LEFT)
  const coverHeaderTable = `
    <w:tbl>
      <w:tblPr>
        <w:bidiVisual/>
        <w:tblW w:w="9500" w:type="dxa"/>
        <w:tblBorders>
          <w:top w:val="none"/><w:left w:val="none"/><w:bottom w:val="none"/><w:right w:val="none"/>
          <w:insideH w:val="none"/><w:insideV w:val="none"/>
        </w:tblBorders>
      </w:tblPr>
      <w:tr>
        <w:tc>
          <w:tcPr>
            <w:tcW w:w="4800" w:type="dxa"/>
            <w:vAlign w:val="center"/>
            ${boxBorder}
            <w:tcMar>
              <w:top w:w="160" w:type="dxa"/><w:bottom w:w="160" w:type="dxa"/>
              <w:left w:w="180" w:type="dxa"/><w:right w:w="180" w:type="dxa"/>
            </w:tcMar>
          </w:tcPr>
          ${ministryCellParagraphs}
        </w:tc>
        <w:tc>
          <w:tcPr><w:tcW w:w="2100" w:type="dxa"/></w:tcPr>
          ${buildParagraph(buildRun("", { sizePt: 10, font }), { before: 0, after: 0 })}
        </w:tc>
        <w:tc>
          <w:tcPr>
            <w:tcW w:w="2600" w:type="dxa"/>
            <w:vAlign w:val="top"/>
          </w:tcPr>
          ${logoCellParagraph}
        </w:tc>
      </w:tr>
    </w:tbl>`;

  const studentLines = String(draft.studentName || "").split(/\r?\n/).filter((l) => l.trim());
  const supervisorLines = String(draft.supervisorName || "").split(/\r?\n/).filter((l) => l.trim());

  const coverParts = [
    coverHeaderTable,
    // Vertical breathing space before centered title
    buildParagraph(buildRun("", { sizePt: 14, font }), { before: 2000, after: 0 }),
    buildParagraph(buildRun(draft.titleAr || "عنوان التقرير", { sizePt: 26, bold: true, font }), {
      align: "center",
      before: 120,
      after: 180,
      line: 360,
    }),
    draft.titleEn?.trim()
      ? buildParagraph(buildRun(draft.titleEn.trim(), { sizePt: 22, bold: true, rtl: false, font: "Arial" }), {
        align: "center",
        rtl: false,
        before: 40,
        after: 220,
        line: 340,
      })
      : "",
    // Prepared by block (centered — fixed label)
    buildParagraph(buildRun("الاعداد", { sizePt: 17, bold: true, underline: true, font }), {
      align: "center",
      before: 1100,
      after: 120,
    }),
    ...studentLines.map((line) =>
      buildParagraph(buildRun(line.trim(), { sizePt: 16.5, bold: true, font }), {
        align: "center",
        before: 40,
        after: 60,
      })
    ),
    // Space before bottom supervisor & fixed academic year row
    buildParagraph(buildRun("", { sizePt: 12, font }), { before: 1800, after: 0 }),
    `<w:tbl>
      <w:tblPr>
        <w:bidiVisual/>
        <w:tblW w:w="9500" w:type="dxa"/>
        <w:tblBorders>
          <w:top w:val="none"/><w:left w:val="none"/><w:bottom w:val="none"/><w:right w:val="none"/>
          <w:insideH w:val="none"/><w:insideV w:val="none"/>
        </w:tblBorders>
      </w:tblPr>
      <w:tr>
        <w:tc>
          <w:tcPr><w:tcW w:w="4500" w:type="dxa"/></w:tcPr>
          ${buildParagraph(buildRun("الاشراف", { sizePt: 17, bold: true, underline: true, font }), {
            align: "center",
            before: 20,
            after: 80,
          })}
          ${supervisorLines.map((line) =>
            buildParagraph(buildRun(line.trim(), { sizePt: 16, bold: true, font }), {
              align: "center",
              before: 20,
              after: 40,
            })
          ).join("")}
        </w:tc>
        <w:tc>
          <w:tcPr><w:tcW w:w="5000" w:type="dxa"/><w:vAlign w:val="bottom"/></w:tcPr>
          ${buildParagraph(buildRun(draft.academicYear || "2026-2027", { sizePt: 14, bold: true, rtl: false, font: "Arial" }), {
            align: "left",
            rtl: false,
            before: 20,
            after: 40,
          })}
        </w:tc>
      </w:tr>
    </w:tbl>`,
  ];

  const bodyParts = [];
  if (blocks.length > 0) {
    bodyParts.push(`<w:p><w:r><w:br w:type="page"/></w:r></w:p>`);
    for (const block of blocks) {
      if (block.type === "h1") {
        bodyParts.push(buildParagraph(buildInlineRuns(block.text, { sizePt: bodySizePt + 4, bold: true, font }), {
          align: "center",
          before: 180,
          after: 180,
          borderBottom: true,
          keepNext: true,
        }));
      } else if (block.type === "h2") {
        bodyParts.push(buildParagraph(buildInlineRuns(block.text, { sizePt: bodySizePt + 2, bold: true, font }), {
          align: "right",
          before: 220,
          after: 100,
          keepNext: true,
        }));
      } else if (block.type === "h3") {
        bodyParts.push(buildParagraph(buildInlineRuns(block.text, { sizePt: bodySizePt + 0.5, bold: true, font }), {
          align: "right",
          before: 160,
          after: 80,
          keepNext: true,
        }));
      } else if (block.type === "p") {
        bodyParts.push(buildParagraph(buildInlineRuns(block.text, { sizePt: bodySizePt, bold: false, font }), {
          align: "justify",
          before: 40,
          after: 130,
          line: 360,
        }));
      } else if (block.type === "blockquote") {
        bodyParts.push(buildParagraph(buildInlineRuns(block.text, { sizePt: bodySizePt, bold: false, font }), {
          align: "justify",
          before: 80,
          after: 120,
          indentRight: 360,
          borderRight: true,
        }));
      } else if (block.type === "ul") {
        for (const item of block.items || []) {
          bodyParts.push(buildParagraph(
            buildRun("• ", { sizePt: bodySizePt, bold: true, font }) + buildInlineRuns(item, { sizePt: bodySizePt, font }),
            { align: "justify", before: 30, after: 80, indentRight: 320, line: 340 }
          ));
        }
      } else if (block.type === "ol") {
        (block.items || []).forEach((item, idx) => {
          bodyParts.push(buildParagraph(
            buildRun(`${idx + 1}. `, { sizePt: bodySizePt, bold: true, font }) + buildInlineRuns(item, { sizePt: bodySizePt, font }),
            { align: "justify", before: 30, after: 80, indentRight: 320, line: 340 }
          ));
        });
      } else if (block.type === "table") {
        bodyParts.push(buildBodyTable(block.rows, font, bodySizePt));
        bodyParts.push(buildParagraph(buildRun("", { sizePt: 8, font }), { before: 0, after: 80 }));
      }
    }
  }

  const pageBordersXml = draft.showOuterBorder
    ? `<w:pgBorders w:offsetFrom="page">
        <w:top w:val="single" w:sz="12" w:space="24" w:color="000000"/>
        <w:left w:val="single" w:sz="12" w:space="24" w:color="000000"/>
        <w:bottom w:val="single" w:sz="12" w:space="24" w:color="000000"/>
        <w:right w:val="single" w:sz="12" w:space="24" w:color="000000"/>
      </w:pgBorders>`
    : "";

  const documentXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main"
            xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships">
  <w:body>
    ${coverParts.join("\n")}
    ${bodyParts.join("\n")}
    <w:sectPr>
      <w:pgSz w:w="11906" w:h="16838"/>
      <w:pgMar w:top="1134" w:right="1134" w:bottom="1134" w:left="1134" w:header="708" w:footer="708" w:gutter="0"/>
      ${pageBordersXml}
      <w:bidi/>
    </w:sectPr>
  </w:body>
</w:document>`;

  const contentTypesXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">
  <Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>
  <Default Extension="xml" ContentType="application/xml"/>
  ${logoPng ? `<Default Extension="png" ContentType="image/png"/>` : ""}
  <Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/>
</Types>`;

  const rootRelsXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  <Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/>
</Relationships>`;

  const docRelsXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  ${logoPng ? `<Relationship Id="rIdLogo" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/image" Target="media/logo.png"/>` : ""}
</Relationships>`;

  const entries = [
    { name: "[Content_Types].xml", data: contentTypesXml },
    { name: "_rels/.rels", data: rootRelsXml },
    { name: "word/document.xml", data: documentXml },
    { name: "word/_rels/document.xml.rels", data: docRelsXml },
  ];
  if (logoPng) {
    entries.push({ name: "word/media/logo.png", data: logoPng.bytes });
  }

  return buildZipBlob(entries);
}
