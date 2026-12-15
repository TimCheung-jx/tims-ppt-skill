# pptxgenjs 关系图模式

以下代码按 13.33 × 7.5 英寸、16:9 页面写。`FONT = "微软雅黑"`；`C` 用 `tim-ppt-design-system` 的品牌色对象。

## 1. 通用 helpers

```js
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
  // 靠近框线的标签默认无填充；需要遮挡线时才传 fill: "FFFFFF"
  if (fill !== false) opts.fill = { color: fill };
  s.addText(text, opts);
}

function dline(s, x1, y1, x2, y2, color, width = 1.8, dashed = false, arrow = true) {
  const x = Math.min(x1, x2), y = Math.min(y1, y2);
  const w = Math.max(0.01, Math.abs(x2 - x1)); // 0 宽/高某些渲染器不画线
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
    x, y, w, h, fill: { color: C.white },
    rectRadius: 0.09, line: { color: C.white, width: 0 },
  });
}
```

## 2. 两案并列型（建筑案）

坐标（英寸，右侧白卡 3.73–12.82 / 1.23–6.62）：

```js
diagramFrame(s);
// 原告
dbox(s, 4.0, 2.55, 2.15, 1.35, "甲开发公司", "原告 / 开发商", C.blue.bg, C.blue.main, 12.5, 10.5);
// 2021 案被告容器
s.addShape("roundRect", { x: 6.85, y: 1.55, w: 2.55, h: 1.95, fill: { color: C.terra.bg }, line: { color: C.terra.main, width: 1.2 }, rectRadius: 0.07 });
s.addText("2021 案被告", { x: 6.95, y: 1.60, w: 2.35, h: 0.28, fontSize: 11.5, bold: true, color: C.terra.dark, fontFace: FONT, align: "center" });
dbox(s, 7.0, 1.93, 2.25, 0.64, "乙建筑公司", "建筑商", C.white, C.terra.main, 11, 10.5);
dbox(s, 7.0, 2.65, 2.25, 0.64, "丙负责人", "负责人 / 共同被告", C.white, C.terra.main, 11, 10.5);
// 2025 案被告容器
s.addShape("roundRect", { x: 6.85, y: 3.75, w: 2.55, h: 1.90, fill: { color: C.terra.bg }, line: { color: C.terra.main, width: 1.2 }, rectRadius: 0.07 });
s.addText("2025 案被告", { x: 6.95, y: 3.80, w: 2.35, h: 0.28, fontSize: 11.5, bold: true, color: C.terra.dark, fontFace: FONT, align: "center" });
s.addText([
  { text: "丁测量师行", options: { bold: true, breakLine: true } },
  { text: "工料测量师", options: { breakLine: true } },
  { text: "戊设计公司", options: { bold: true, breakLine: true } },
  { text: "建筑设计师", options: { breakLine: true } },
  { text: "己结构工程师", options: { bold: true, breakLine: true } },
  { text: "结构工程师", options: {} },
], { x: 6.98, y: 4.10, w: 2.30, h: 1.45, fontSize: 10.2, color: C.text, fontFace: FONT, align: "center", valign: "middle", lineSpacingMultiple: 1.1 });
// 同一项目
dbox(s, 9.85, 2.55, 2.60, 1.35, "示例联排别墅项目", "多项缺陷，以防水系统为主", C.amber.bg, C.amber.main, 12, 10.5);
// 合并审理
dbox(s, 4.0, 4.55, 2.15, 0.85, "两案合并审理", "证据共用", C.amber.bg, C.amber.main, 11, 10.2);
// 主干：原告 → 上下两个容器
dline(s, 6.15, 3.22, 6.55, 3.22, C.blue.main, 1.8, false, false);
dline(s, 6.55, 2.52, 6.55, 4.72, C.blue.main, 1.8, false, false);
dline(s, 6.55, 2.52, 6.82, 2.52, C.blue.main, 1.8, false, true);
dline(s, 6.55, 4.72, 6.82, 4.72, C.blue.main, 1.8, false, true);
dlabel(s, 4.85, 2.12, 1.62, "2021 案：约 500 万澳元", 10.5, C.blue.dark, "right");
dlabel(s, 6.85, 3.42, 2.50, "2025 案：约 150 万澳元", 10, C.blue.dark, "left"); // 无填充
// 两容器 → 项目
[[2.52, 2.18], [4.72, 4.98]].forEach(([yy, ly], idx) => {
  dline(s, 9.40, yy, 9.62, yy, C.amber.main, 1.8, false, false);
  dline(s, 9.62, yy, 9.62, 3.22, C.amber.main, 1.8, false, false);
  if (idx === 0) dline(s, 9.62, 3.22, 9.82, 3.22, C.amber.main, 1.8, false, true);
  dlabel(s, 9.42, ly, 0.98, "同一项目", 10, C.amber.dark, "left");
});
// 合并 → 原告
dline(s, 5.07, 4.55, 5.07, 3.92, C.amber.main, 1.8, false, true);
dlabel(s, 3.95, 4.14, 1.00, "合并审理", 10, C.amber.dark, "right");
dlegend(s, 4.0, 5.78, [
  { color: C.blue.main, label: "诉讼 / 索赔" },
  { color: C.amber.main, label: "同一项目 / 程序" },
]);
s.addText("两案已合并审理，证据共用；合计索赔约 650 万澳元。", { x: 4.0, y: 6.28, w: 8.55, h: 0.28, fontSize: 11, color: C.sub, fontFace: FONT });
```

要点：
- 2025 案金额标签放在两个容器之间的空隙，**无填充**，否则白色底会切断 2021 容器的底边。
- 合并审理标签放在竖线左侧，避免和 2025 标签挤在一起。

## 3. 三角对抗型（业主案）

```js
diagramFrame(s);
dbox(s, 4.0, 2.70, 2.50, 1.30, "业主法团（示例）", "原告 / 共有部分所有人", C.terra.bg, C.terra.main, 12, 10.5);
dbox(s, 7.60, 1.80, 2.60, 1.00, "乙建筑公司", "第一被告 / 建筑商", C.terra.bg, C.terra.main, 12, 10.5);
dbox(s, 7.60, 3.60, 2.60, 1.10, "甲开发公司", "第二被告 / 开发商（我方）", C.blue.bg, C.blue.main, 11.5, 10.5);
dbox(s, 4.0, 4.35, 2.50, 0.90, "业主（含甲开发公司 6、9 号单元）", "8 号单元业主 X 为业委会代表", C.amber.bg, C.amber.main, 10.5, 9.8);
// 原告 → 第一被告
dline(s, 6.50, 3.00, 7.00, 3.00, C.blue.main, 1.8, false, false);
dline(s, 7.00, 3.00, 7.00, 2.30, C.blue.main, 1.8, false, false);
dline(s, 7.00, 2.30, 7.57, 2.30, C.blue.main, 1.8, false, true);
dlabel(s, 6.52, 2.02, 1.02, "法定保修责任", 10, C.blue.dark, "left");
// 原告 → 第二被告
dline(s, 6.50, 3.55, 7.00, 3.55, C.blue.main, 1.8, false, false);
dline(s, 7.00, 3.55, 7.00, 4.15, C.blue.main, 1.8, false, false);
dline(s, 7.00, 4.15, 7.57, 4.15, C.blue.main, 1.8, false, true);
dlabel(s, 6.52, 4.20, 1.02, "法定保修责任", 10, C.blue.dark, "left");
// 第二被告 → 第一被告（追偿）
dline(s, 8.90, 3.60, 8.90, 2.83, C.gray.main, 1.5, true, true);
dlabel(s, 9.02, 3.14, 0.70, "追偿", 10, C.gray.dark, "left");
// 业主 → 原告（成员）
dline(s, 5.25, 4.35, 5.25, 4.03, C.amber.main, 1.8, false, true);
dlabel(s, 5.36, 4.04, 0.65, "成员", 10, C.amber.dark, "left");
dlegend(s, 4.0, 5.42, [
  { color: C.blue.main, label: "诉讼 / 索赔" },
  { color: C.gray.main, label: "追偿", dash: true },
  { color: C.amber.main, label: "成员" },
]);
s.addText("注：原告的诉状引用建筑商在 2021/00000001 案中提交的专家报告（若干项）。", { x: 4.0, y: 6.25, w: 8.55, h: 0.28, fontSize: 10.5, color: C.sub, fontFace: FONT });
// 右侧空 2" 以上时，补一个“案件要点/下一步”浅蓝面板，避免左重右空
```

要点：
- 第二处“法定保修责任”要放在**水平线下方**（y≈4.20），不要放在竖线路径上，否则白色底会压线。
- 注释放图下；不要把“引用建筑商专家报告”做成一个悬空方框，否则读者不知道它属于谁。

## 4. 多点主张型（商事案）

```js
diagramFrame(s);
dbox(s, 4.0, 2.70, 2.50, 1.40, "原告", "原告甲、原告乙\n甲投资基金公司", C.terra.bg, C.terra.main, 12, 10);
dbox(s, 7.40, 1.80, 2.60, 1.00, "个人被告", "主席甲、副主席乙", C.blue.bg, C.blue.main, 11.5, 10);
dbox(s, 7.40, 3.50, 2.60, 1.10, "公司被告（7 家）", "7 家甲项目公司", C.blue.bg, C.blue.main, 11.5, 10.5);
dbox(s, 10.40, 3.50, 2.10, 1.10, "第三方取证", "机构 A、机构 B、个人 C", C.gray.bg, C.gray.main, 11, 9.8);
dbox(s, 4.0, 4.35, 2.50, 0.85, "控制公司", "丙控制公司、丁控制公司", C.gray.bg, C.gray.main, 11, 10);
// 原告 → 个人/公司被告：一条干线，一个标签
dline(s, 6.50, 3.20, 6.90, 3.20, C.blue.main, 1.8, false, false);
dline(s, 6.90, 2.30, 6.90, 4.05, C.blue.main, 1.8, false, false);
dline(s, 6.90, 2.30, 7.37, 2.30, C.blue.main, 1.8, false, true);
dline(s, 6.90, 4.05, 7.37, 4.05, C.blue.main, 1.8, false, true);
dlabel(s, 6.95, 3.20, 1.00, "管理费", 10, C.blue.dark, "left");
// 原告 → 控制公司
dline(s, 5.25, 4.10, 5.25, 4.32, C.gray.main, 1.6, true, true);
// 公司被告 → 第三方
dline(s, 10.00, 4.05, 10.37, 4.05, C.gray.main, 1.8, false, true);
dlabel(s, 10.02, 3.72, 0.35, "取证", 10, C.gray.dark, "left", false); // 无填充 + margin 0
dlegend(s, 4.0, 5.28, [
  { color: C.blue.main, label: "诉讼 / 索赔" },
  { color: C.gray.main, label: "控制", dash: true },
  { color: C.gray.main, label: "取证" },
]);
s.addText("答辩状已提交，提出多项抗辩；反诉尚未启动，是否和解待决策。", { x: 4.0, y: 6.28, w: 8.55, h: 0.26, fontSize: 10.5, color: C.sub, fontFace: FONT });
```

要点：
- 两条分支只写一个“管理费”标签，否则会被读成两笔费用。
- “控制”和“取证”都用暖灰，靠虚线与实线区分；不要再引入一个橙色，保持 3 个语义色系。

## 5. 左侧信息卡（`infoCard`）

```js
function infoCard(s, rows, color, pitch = 0.86) {
  s.addShape("roundRect", { x: 0.5, y: 1.30, w: 3.1, h: 5.34, fill: { color: C.white }, rectRadius: 0.09, line: { color: C.white, width: 0 } });
  rows.forEach(([k, v, y], i) => {
    const yy = y || (1.50 + i * pitch);
    s.addText(k, { x: 0.70, y: yy, w: 2.68, h: 0.22, fontSize: 10.5, bold: true, color: color.dark, fontFace: FONT });
    s.addText(v, { x: 0.70, y: yy + 0.22, w: 2.68, h: 0.80, fontSize: 12.0, color: C.text, fontFace: FONT, valign: "top", lineSpacingMultiple: 1.15 });
  });
}
```

- 6 个字段、3.1" 宽时，value 用 12pt；不要用 11.5pt 以下。
- 长字段手动断行，避免“责任，”孤行；“标的”不要写“（500 + 150）”这种会拆行的算式，直接写“合计约 650 万澳元”。

## 6. 表格外框修正

```python
# scripts/fix_table_frames.py
from pptx import Presentation
from pptx.oxml.ns import qn
import sys

src, dst = sys.argv[1], sys.argv[2]
prs = Presentation(src)
for slide in prs.slides:
    for shape in slide.shapes:
        if not shape.has_table:
            continue
        total = sum(int(r._tr.get('h')) for r in shape.table.rows if r._tr.get('h'))
        ext = shape._element.find('.//' + qn('a:ext'))
        if total and ext is not None:
            ext.set('cy', str(total))
prs.save(dst)
```

生成顺序：`node gen_ppt.js` → `fix_table_frames.py` → `compress_pptx.py` → copy。
