---
name: ppt-native-relationship-diagrams
description: 用 pptxgenjs 原生形状绘制 PPT 关系图、主体关系图、案件关系图、架构图与流程图，并处理连线、箭头、标签、图例、表格高度和逐页缩略图 QA。只要 PPT 里出现“关系图 / 主体关系 / 架构图 / 画图 / 连线 / 箭头 / 图例 / 标签压线 / 表格被压扁 / 图片文字太小”，或用户要求把 PNG 关系图改成可编辑形状、修第 3 页表格格式、做交付前版面审核，就使用本 skill。它解决的是“图能看懂、线不交叉压字、字够大、PowerPoint/WPS 打开不乱”的问题，不是替代 tim-ppt-design-system 的整体视觉规范。
---

# PPT 原生关系图：绘制与版面 QA

## 先读什么

1. 先读 `tim-ppt-design-system`（`brand-dna.md`、`color-system.md`、`layouts.md`、`shapes.md`、`chinese-copywriting.md`）。本 skill 只负责关系图和版面技术，不重复设计系统的色彩/字体/文案原则。
2. 再看本 skill 的 `references/patterns.md`（可直接复制的 pptxgenjs 组件与三种关系图布局）。
3. 交付前按 `references/qa.md` 逐条检查。

## 适用与不适用

**适用**
- 用 pptxgenjs 从零画案件关系图、主体关系图、组织/架构图、流程图。
- 把已经贴进 PPT 的 PNG 关系图改成可编辑原生形状。
- 关系图出现标签压线、箭头交叉、图例不清、文字太小。
- 第 3 页这类“表格被 Quick Look 压扁/与下方横条重叠”的版面问题。
- PPT 交付前的坐标级版面复核。

**不适用**
- 整体视觉规范（配色、字体、卡片、文案）——用 `tim-ppt-design-system`。
- 统计图、图表、数据可视化——用对应图表工具，不要用关系图 helper 硬画。
- Word/Excel 版面——用 `docx` / `xlsx` 相关 skill。

## 快速开始

```js
const { makeDiagramKit } = require("./scripts/diagram-helpers");
const { dbox, dlabel, dline, dlegend, diagramFrame } = makeDiagramKit({ FONT, C });

diagramFrame(s);
dbox(s, 4.0, 2.55, 2.15, 1.35, "甲开发公司", "原告 / 开发商", C.blue.bg, C.blue.main, 12.5, 10.5);
dline(s, 6.15, 3.22, 6.55, 3.22, C.blue.main, 1.8, false, false);
dline(s, 6.55, 2.52, 6.55, 4.72, C.blue.main, 1.8, false, false);
dline(s, 6.55, 2.52, 6.82, 2.52, C.blue.main, 1.8, false, true);
dlabel(s, 4.85, 2.12, 1.62, "2021 案：约 500 万澳元", 10.5, C.blue.dark, "right");
```

生成后按顺序跑：`fix_table_frames.py` → `compress_pptx.py` → `qa_ppt.py`。不要先生成 PNG 再贴图。

## 核心判断：关系图用原生形状，不用 PNG

**默认用 `pptxgenjs` 的 `roundRect`、`line`、`ellipse`、`addText` 画关系图，不把 matplotlib / SVG 渲染成 PNG 再贴进 PPT。**

原因：
- PNG 缩小到 8–9 英寸宽后，图内 10–12px 的字会变成 7–8pt，主席/管理层看不清；提高导出分辨率不改变等效字号，除非同时改字号比例。
- 原生形状的文字可编辑、可搜索、可在 PowerPoint/WPS 里改；不会出现“图里字太小但没法改”的死局。
- 箭头、标签、图例的坐标可直接控制，能精确避开框线和文字。

只有照片、复杂插画、地图、统计图才用图片。关系图、流程图、架构图一律原生。

## 画布与版式

以 13.33 × 7.5 英寸（16:9）为例：
- 左侧信息卡：`x=0.5–3.6`，`y=1.30–6.64`。
- 右侧关系图白卡：`x=3.73–12.82`，`y=1.23–6.62`。
- 图内主区域：`x=4.0–12.6`，`y=1.55–6.3`。
- 页面标题：`y=0.14`，高 0.58；副标题 `y=0.74`；页脚 `y=7.04`。
- 图例放主区域下方 `y≈5.4–5.8`；注释放 `y≈6.25–6.4`；不要贴页脚（至少留 0.1"）。

如果右侧只剩 6–7 英寸宽，先把左侧信息卡压到 3.1–3.6"，不要为了塞文字把关系图缩到 6" 以下。

## 五个组件

完整代码见 `references/patterns.md` 与 `scripts/diagram-helpers.js`。

### 1. 框 `dbox`
- `roundRect`，圆角 `rectRadius: 0.07`。
- 标题 11–13pt 加粗；说明 9.8–10.5pt；颜色用品牌色。
- 两行文本用 `textRuns()` 拆成独立 run，避免标题和说明挤在一起。

### 2. 容器 `container`
- 外层大 `roundRect` 用浅色底 + 同色描边，顶部放“2021 案被告”“2025 案被告”等组名。
- 子框用白色底 + 同色描边，放在容器内，不要与外层边框贴边（≥0.12"）。
- 箭头指向**容器边缘**，不要指向容器里的某个子框；读者会把容器当作一个整体。

### 3. 箭头 `dline`
用 `addShape("line")`，关键是四件事：
- `line.endArrowType = "triangle"` 才有箭头。
- `x=min(x1,x2), y=min(y1,y2), w=abs(dx), h=abs(dy)`，再用 `flipH: x2<x1`、`flipV: y2<y1` 控制方向。
- `w`/`h` 至少 0.01"，不能为 0，否则某些渲染器不画线。
- 宁可画正交折线（横→竖→横），不要画长斜线；斜线最容易压字、交叉。

### 4. 标签 `dlabel`
- 标签不要在容器边框上“擦”出缺口：**靠近边框的标签一律无填充**（`fill: false`），或把标签移到边框外 ≥0.06"。
- 白色填充的标签会切断下面的框线，肉眼看起来像容器“开口”；这是最常见的 P0。
- 标签文本框 `margin: 0`，否则 0.1" 默认内边距会把 0.35" 宽的小标签挤到折行。
- 金额标签写“约 500 万澳元”“约 150 万澳元”，不要只写“500 万”。

### 5. 图例与注释 `dlegend`
- 每个图例项：0.38" 线样 + 11pt 文字；线型/颜色必须和图中关系一致。
- 图例放在图内左下或下方，不要和注释重叠；注释用 10.5–11pt，写清“谁引用谁/什么关系”。
- 语义色只保留 3 类：我方（灰蓝）、对方（勃艮第红）、中性/项目（香槟金或暖灰）。不要出现工具默认的亮蓝 #2563eb、亮橙 #f97316、紫色 #7c3aed。

## 三种常用布局

### A. 两案并列型（建筑案一/案二）
左：原告主体。中：上下两个“被告容器”。右：同一项目框。
- 原告右侧拉一条竖干线，再分叉到上下两个容器；两个分支各一个金额标签。
- 两个容器右侧各拉一条线汇入项目框，标“同一项目”。
- 下方放“合并审理 / 证据共用”框，箭头向上指向原告。
- 图例：诉讼/索赔（蓝）、同一项目/程序（金）。

### B. 三角对抗型（业主案）
左：原告（业主法团）。右上：第一被告。右下：第二被告（我方）。
- 原告 → 第一被告、原告 → 第二被告，各标“法定保修责任”。
- 第二被告 → 第一被告，虚线标“追偿”。
- 下方：业主/成员框 → 原告，标“成员”。
- 图下注释写“原告的诉状引用建筑商专家报告（若干项）”。
- 右侧如果空 2" 以上，放一个“案件要点 / 下一步”浅蓝卡，不要留一大块白。

### C. 多点主张型（商事案）
左：原告。右上：个人被告。右中：公司被告。右：第三方取证。左下：原告控制公司。
- 原告右侧竖干线，向上分叉到个人被告，向下分叉到公司被告；**只在分叉处放一个“5% 管理费”标签**，不要两条线各写一次，否则会被读成两笔 5%。
- 原告 → 控制公司：灰色虚线“控制”。
- 公司被告 → 第三方：灰色实线“取证”。
- 图例：诉讼/索赔（蓝实线）、控制（灰虚线）、取证（灰实线）。

## 表格高度：Quick Look 会骗你

`pptxgenjs` 的 `addTable` 用 `rowH` 设行高，但生成的 `graphicFrame/a:ext cy` 常常还是 1.0"。Quick Look 按外框高度压扁表格，看起来表格很小、不重叠；PowerPoint/WPS 按 `a:tr h` 渲染，表格实际可能高得多，压住下面的横条或页脚。

**做法**：生成后跑 `scripts/fix_table_frames.py`，把每个表格的 `a:ext cy` 改成该表 `a:tr h` 之和，再压缩/交付。判断表底只看 `tr h` 之和，不看缩略图。

## 版面 QA 流程

1. **结构检查**：`python3 scripts/fix_table_frames.py in.pptx out.pptx`；`python3 scripts/dump_shapes.py out.pptx` 看坐标、字号、填充类型。
2. **逐页缩略图**：`python3 scripts/qa_ppt.py out.pptx qa/`，会把每页移到首页另存临时文件再 `qlmanage`，不会激活 PowerPoint/Keynote。
3. **重点看**：第 3 页表格底 vs 页脚；三张关系图的标签是否压框线、箭头是否指向明确、图例/注释是否重叠；左卡最后一行是否压到下一字段。
4. **独立审核**：交付前让另一个 agent 只看坐标 + 缩略图，按 P0（重叠/裁切/看不清/颜色违规）和 P1（影响阅读）列问题；修改后再让它复核 P0。自己写的东西自己看不出压线，这一步值得做。
5. **文案**：按 `tim-ppt-design-system/references/chinese-copywriting.md` 去 AI 味；不要把“安全、高效、可靠、创新”这类口号式压缩词写进汇报。

## 常见坑（按出现频率）

1. **白底标签切断框线**：标签靠近容器边框时，白底会把边框擦掉。改无填充，或移到边框外。
2. **标签框太窄折行**：`margin:0`，宽度按字数留足；0.35" 放两个 10pt 汉字很勉强。
3. **`line` 的 w/h 为 0**：某些渲染器不画；最小 0.01"。
4. **箭头方向反了**：用 `flipH/flipV` 控制，不要靠负的 w/h。
5. **图内字号太小**：9.8pt 是底线，节点标题至少 10.5–12.5pt；左卡 value 12pt。
6. **工具默认色**：matplotlib/SVG 默认亮蓝、亮橙、紫、翠绿，全部不在品牌色板；换成 `1B2A4A / B08D4A / 8C3B3B / 5B7BA6 / 87877F`。
7. **图表框外框与行高不一致**：跑 `fix_table_frames.py`。
8. **pptxgenjs compression 不生效**：`compress_pptx.py` 重打包，见 `tim-ppt-design-system` 的说明。
9. **关系图里出现非当事人家庭成员**：只画当事人、当事公司、受控公司；非当事人家庭成员不画。

## 验证 skill 自身

```bash
python3 -m py_compile .claude/skills/ppt-native-relationship-diagrams/scripts/*.py
node --check .claude/skills/ppt-native-relationship-diagrams/scripts/diagram-helpers.js
python3 .claude/skills/ppt-native-relationship-diagrams/scripts/fix_table_frames.py deck.pptx /tmp/check.pptx --dry-run
python3 .claude/skills/ppt-native-relationship-diagrams/scripts/qa_ppt.py deck.pptx /tmp/qa-check
```

`qa_ppt.py` 依赖 macOS 的 `qlmanage`。Linux 上用 LibreOffice 转 PDF + `pdftoppm`；不要为此启动 GUI。

## 文件

- `references/patterns.md` — 可复制的 `dbox / dlabel / dline / dlegend / container` 代码与三种布局坐标。
- `references/qa.md` — P0/P1 检查表、命令、独立审核提示词。
- `scripts/diagram-helpers.js` — 通用 helper（`makeDiagramKit`）。
- `scripts/fix_table_frames.py` — 表格外框高度修正。
- `scripts/qa_ppt.py` — 逐页 Quick Look 缩略图。
- `scripts/dump_shapes.py` — 输出每页形状坐标/字号/填充，便于查重叠。
