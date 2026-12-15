// pptxgenjs 原生关系图 helpers
// 用法：
//   const { makeDiagramKit } = require("./diagram-helpers");
//   const { dbox, dlabel, dline, dlegend, diagramFrame } = makeDiagramKit({ FONT: "微软雅黑", C });
//   dbox(slide, x, y, w, h, "标题", "说明", C.blue.bg, C.blue.main);
"use strict";

function makeDiagramKit({ FONT, C }) {
  function textRuns(title, sub, ts, ss) {
    const runs = [{ text: title, options: { bold: true, fontSize: ts, color: C.text, breakLine: !!sub } }];
    if (sub) {
      sub.split("\n").forEach((part, i, arr) => {
        runs.push({ text: part, options: { fontSize: ss, color: C.sub, breakLine: i < arr.length - 1 } });
      });
    }
    return runs;
  }

  function dbox(s, x, y, w, h, title, sub, fill, stroke, ts = 11.5, ss = 10) {
    s.addShape("roundRect", {
      x, y, w, h,
      fill: { color: fill },
      line: { color: stroke, width: 1.25 },
      rectRadius: 0.07,
    });
    s.addText(textRuns(title, sub, ts, ss), {
      x: x + 0.06, y: y + 0.04, w: w - 0.12, h: h - 0.08,
      fontFace: FONT, align: "center", valign: "middle", lineSpacingMultiple: 1.1,
    });
  }

  function dlabel(s, x, y, w, text, size = 10.5, color = C.sub, align = "center", fill = false) {
    const opts = {
      x, y, w, h: 0.28,
      fontSize: size, color, fontFace: FONT,
      align, valign: "middle", margin: 0,
    };
    // 默认无填充：靠近框线的标签不会把边框擦出白色缺口。
    // 只有确实需要遮挡线时才传 fill: "FFFFFF"。
    if (fill !== false) opts.fill = { color: fill };
    s.addText(text, opts);
  }

  function dline(s, x1, y1, x2, y2, color, width = 1.8, dashed = false, arrow = true) {
    const x = Math.min(x1, x2), y = Math.min(y1, y2);
    // w/h 不能为 0，否则部分渲染器不画线；0.01" 足够。
    const w = Math.max(0.01, Math.abs(x2 - x1));
    const h = Math.max(0.01, Math.abs(y2 - y1));
    const line = { color, width };
    if (dashed) line.dashType = "dash";
    if (arrow !== false) line.endArrowType = "triangle";
    s.addShape("line", { x, y, w, h, line, flipH: x2 < x1, flipV: y2 < y1 });
  }

  function dlegend(s, x, y, items) {
    items.forEach((it, i) => {
      const yy = y + i * 0.30;
      s.addShape("line", {
        x, y: yy + 0.14, w: 0.38, h: 0,
        line: { color: it.color, width: 2, dashType: it.dash ? "dash" : "solid" },
      });
      s.addText(it.label, {
        x: x + 0.48, y: yy, w: 2.0, h: 0.28,
        fontSize: 11, color: C.sub, fontFace: FONT, valign: "middle",
      });
    });
  }

  function diagramFrame(s, x = 3.73, y = 1.23, w = 9.09, h = 5.39) {
    s.addShape("roundRect", {
      x, y, w, h,
      fill: { color: C.white },
      rectRadius: 0.09,
      line: { color: C.white, width: 0 },
    });
  }

  return { textRuns, dbox, dlabel, dline, dlegend, diagramFrame };
}

module.exports = { makeDiagramKit };
