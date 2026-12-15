// 调色板驱动的 pptxgenjs 骨架
// 用法：
//   1) 在项目目录 npm i pptxgenjs
//   2) PALETTE=fresh node theme-template.js
//      PALETTE=navy  node theme-template.js
// 输出：theme-demo_<配色>_<日期>.pptx
//
// 原则：版面代码只引用 C / COVER / BAND / PANEL / CIRCLE 语义别名，
//       换配色只改 PALETTES，不动版面。
"use strict";

const pptxgen = require("pptxgenjs");

const FONT = "微软雅黑";
const PALETTE_KEY = process.env.PALETTE || "fresh";

const PALETTES = {
  fresh: {
    outSuffix: "清蓝版_",
    pageBg: "F7FAFD", text: "1F2A37", sub: "5C6A78", muted: "8C99A6", cardLine: "E1EAF3",
    primary: "2C6E9F", accent: "C39A4E",
    teal:  { main: "1A7A66", dark: "146353", bg: "E7F6F1", accent: "A9D8CA" },
    amber: { main: "C08A2E", dark: "8A5F1C", bg: "FBF2DE", accent: "E7C98A" },
    terra: { main: "C0504D", dark: "8E3533", bg: "FBEAE8", accent: "E3B3B0" },
    blue:  { main: "2C6E9F", dark: "1F4F73", bg: "EAF3FA", accent: "B7D2E8" },
    gray:  { main: "8A8F98", dark: "5F646B", bg: "F3F4F6", accent: "D5D8DD" },
    cover: { bg: "F7FAFD", title: "1F2A37", subtitle: "2C6E9F", meta: "8C99A6",
             ringFill: "F7FAFD", ringOuter: "DCE9F3", ringInner: "2C6E9F", ringDot: "C39A4E" },
    band:  { bg: "EAF3FA", text: "1F2A37", accent: "1F4F73" },
    panel: { bg: "EAF3FA", title: "1F4F73", number: "1F4F73", label: "5C6A78", line: "C7DBEA" },
    circle:{ bg: "2C6E9F", text: "FFFFFF", sub: "FFFFFF", ring: "C39A4E" },
  },
  navy: {
    outSuffix: "深蓝版_",
    pageBg: "F6F3EC", text: "2B2B2B", sub: "5F5E5A", muted: "87877F", cardLine: null,
    primary: "1B2A4A", accent: "B08D4A",
    teal:  { main: "2E7D6B", dark: "1F5A4C", bg: "E8F1EE", accent: "A9C9BE" },
    amber: { main: "B08D4A", dark: "7A5F2E", bg: "F3ECDD", accent: "DCC493" },
    terra: { main: "8C3B3B", dark: "662727", bg: "F5E8E8", accent: "D5A9A9" },
    blue:  { main: "5B7BA6", dark: "3D5775", bg: "EAF0F7", accent: "B6C7DB" },
    gray:  { main: "87877F", dark: "5F5F59", bg: "EFEEE9", accent: "D4D3CC" },
    cover: { bg: "1B2A4A", title: "FFFFFF", subtitle: "B08D4A", meta: "B9C0D0",
             ringFill: "1B2A4A", ringOuter: "2E3C5C", ringInner: "B08D4A", ringDot: "B08D4A" },
    band:  { bg: "1B2A4A", text: "FFFFFF", accent: "B08D4A" },
    panel: { bg: "1B2A4A", title: "B08D4A", number: "FFFFFF", label: "D9DDE6", line: "3A4A6E" },
    circle:{ bg: "1B2A4A", text: "FFFFFF", sub: "C9D0DE", ring: "B08D4A" },
  },
};

const P = PALETTES[PALETTE_KEY];
const C = {
  text: P.text, sub: P.sub, muted: P.muted,
  white: "FFFFFF", pageBg: P.pageBg,
  teal: P.teal, amber: P.amber, terra: P.terra, blue: P.blue, gray: P.gray,
};
const COVER = P.cover;
const BAND = P.band;
const PANEL = P.panel;
const CIRCLE = P.circle;
const FOOT = "机构/部门 ｜ 2026年11月";

const pptx = new pptxgen();
pptx.defineLayout({ name: "W169", width: 13.33, height: 7.5 });
pptx.layout = "W169";
let pageNo = 0;

function newSlide(bg, plain) {
  const s = pptx.addSlide();
  s.background = { color: bg || C.pageBg };
  pageNo += 1;
  if (!plain) footer(s);
  return s;
}
function footer(s) {
  s.addText(FOOT, { x: 0.5, y: 7.06, w: 9.5, h: 0.26, fontSize: 9, color: C.sub, fontFace: FONT });
  s.addText(String(pageNo).padStart(2, "0"), {
    x: 11.9, y: 7.06, w: 0.93, h: 0.26, fontSize: 9, color: C.sub, fontFace: FONT, align: "right",
  });
}
function title(s, text, sub) {
  s.addText(text, { x: 0.5, y: 0.14, w: 12.33, h: 0.6, fontSize: 23, bold: true, color: C.text, fontFace: FONT });
  if (sub) s.addText(sub, { x: 0.5, y: 0.78, w: 12.33, h: 0.32, fontSize: 14, color: C.sub, fontFace: FONT });
}
function badge(s, x, y, d, color, text, fs) {
  s.addShape("ellipse", { x, y, w: d, h: d, fill: { color }, line: { color, width: 0 } });
  const txtColor = color === C.amber.main ? C.text : C.white;
  s.addText(text, { x, y, w: d, h: d, fontSize: fs || 13, color: txtColor, bold: true, align: "center", valign: "middle", fontFace: FONT });
}
function card(s, x, y, w, h, fill) {
  const isWhite = fill === C.white && P.cardLine;
  s.addShape("roundRect", {
    x, y, w, h, fill: { color: fill }, rectRadius: 0.09,
    line: { color: isWhite ? P.cardLine : fill, width: isWhite ? 0.75 : 0 },
  });
}
function kv(s, x, y, w, h, label, text, color, fs) {
  s.addText([
    { text: label + "　", options: { bold: true, color } },
    { text, options: { color: C.text } },
  ], { x, y, w, h, fontSize: fs || 14, fontFace: FONT, lineSpacingMultiple: 1.35, valign: "top" });
}

// ==================== 封面 ====================
(() => {
  const s = newSlide(COVER.bg, true);
  s.addText("机构 · 场合", { x: 1.1, y: 1.08, w: 8, h: 0.32, fontSize: 12, color: COVER.sub, fontFace: FONT });
  s.addShape("line", { x: 1.1, y: 1.55, w: 1.6, h: 0, line: { color: COVER.subtitle, width: 2.5 } });
  s.addText("主标题：一句结论", { x: 1.1, y: 1.82, w: 8.1, h: 0.95, fontSize: 34, bold: true, color: COVER.title, fontFace: FONT, valign: "middle" });
  s.addText("副标题：给谁、讲什么", { x: 1.1, y: 2.94, w: 8.3, h: 0.55, fontSize: 20, color: COVER.subtitle, fontFace: FONT, valign: "middle" });
  s.addShape("ellipse", { x: 9.15, y: 1.55, w: 3.25, h: 3.25, fill: { color: COVER.ringFill }, line: { color: COVER.ringOuter, width: 11 } });
  s.addShape("ellipse", { x: 9.78, y: 2.18, w: 2.0, h: 2.0, fill: { color: COVER.ringFill }, line: { color: COVER.ringInner, width: 1.25 } });
  s.addShape("ellipse", { x: 10.63, y: 3.03, w: 0.3, h: 0.3, fill: { color: COVER.ringDot }, line: { color: COVER.ringDot, width: 0 } });
  s.addText("主讲人 ｜ 2026年11月", { x: 1.1, y: 4.78, w: 8, h: 0.6, fontSize: 12.5, color: COVER.meta, fontFace: FONT });
  s.addShape("rect", { x: 0, y: 7.42, w: 13.33, h: 0.08, fill: { color: COVER.subtitle }, line: { color: COVER.subtitle, width: 0 } });
})();

// ==================== 内容页示例 ====================
(() => {
  const s = newSlide();
  title(s, "页面标题：写结论", "副标题：解释范围或口径");
  const w = 3.95, gap = 0.24, y = 1.35, h = 4.0;
  [
    { n: "1", col: C.teal, h: "第一点", b: "一句话说清事实或动作。" },
    { n: "2", col: C.amber, h: "第二点", b: "一句话说清事实或动作。" },
    { n: "3", col: C.terra, h: "第三点", b: "一句话说清事实或动作。" },
  ].forEach((it, i) => {
    const x = 0.5 + i * (w + gap);
    card(s, x, y, w, h, it.col.bg);
    badge(s, x + 0.24, y + 0.22, 0.5, it.col.main, it.n, 16);
    s.addText(it.h, { x: x + 0.88, y: y + 0.2, w: w - 1.0, h: 0.5, fontSize: 18, bold: true, color: it.col.dark, fontFace: FONT, valign: "middle" });
    s.addText(it.b, { x: x + 0.24, y: y + 1.0, w: w - 0.48, h: h - 1.15, fontSize: 14, color: C.text, fontFace: FONT, lineSpacingMultiple: 1.45, valign: "top" });
  });
  s.addShape("roundRect", { x: 0.5, y: 5.75, w: 12.33, h: 0.75, fill: { color: BAND.bg }, rectRadius: 0.08, line: { color: BAND.bg, width: 0 } });
  s.addText([
    { text: "一句话带走", options: { bold: true, color: BAND.accent } },
    { text: "：这页最想让听众记住什么。", options: { color: BAND.text } },
  ], { x: 0.85, y: 5.75, w: 11.6, h: 0.75, fontSize: 15, fontFace: FONT, valign: "middle" });
  s.addNotes("（约 2 分钟）\n\n这里放这一页的逐字稿。");
})();

const out = `theme-demo_${P.outSuffix}20261108.pptx`;
pptx.writeFile({ fileName: out }).then(f => console.log("saved:", f));
