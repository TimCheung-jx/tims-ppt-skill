# Tim's PPT Skill

[![License: MIT + NO CLAUDE](https://img.shields.io/badge/License-MIT%20%2B%20NO%20CLAUDE-red.svg)](LICENSE)
[![OpenClaw](https://img.shields.io/badge/OpenClaw-Skill-blue)](https://openclaw.ai)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black)

[中文](#中文说明) · [English](#english)

---

## 中文说明

Tim 的 PPT 技能合集。全部示例均已脱敏，人名、公司名、金额与案号均为虚构。

### 包含的技能

| 技能 | 作用 |
|---|---|
| [`tim-ppt-design-system`](tim-ppt-design-system/) | PPT 设计系统：默认「清蓝明快版」色彩体系、排版规范、9 种布局模式、视觉组件、从材料到交付的完整制作流程与独立质检规则 |
| [`case-biweekly-report`](case-biweekly-report/) | 案件双周工作汇报：把邮件、法律文书、翻译稿等材料梳理成面向集团领导的中文汇报文稿，并按 PPT 设计系统输出 PPT |
| [`ppt-native-relationship-diagrams`](ppt-native-relationship-diagrams/) | PPT 原生关系图：用 pptxgenjs 原生形状绘制关系图、架构图、流程图，含连线几何、标签、图例、表格高度修复与逐页缩略图 QA |

### 安装

把需要的技能目录复制到 Agent 的技能目录，例如 MyAgents 用户级技能目录：

```bash
cp -R tim-ppt-design-system ~/.myagents/skills/
cp -R case-biweekly-report ~/.myagents/skills/
cp -R ppt-native-relationship-diagrams ~/.myagents/skills/
```

启用后即可在对话中通过触发词调用（如「做 PPT」「双周汇报」「画关系图」）。

### 依赖

- Node.js + `pptxgenjs`（在项目工作区执行 `npm i pptxgenjs`）
- Python 3 + `python-pptx`
- macOS `qlmanage`（用于逐页缩略图 QA；Linux 可改用 LibreOffice + `pdftoppm`）

### 说明

- 示例中出现的「Tim」为技能作者署名；其余案例主体、金额、案号、日期均为虚构演示数据。
- 本仓库不含任何 API Key、Token、密码或真实客户／案件信息。

---

## English

A collection of Tim's presentation (PowerPoint) Agent Skills. All examples are sanitized — names, companies, amounts, and case numbers are fictional.

### Included Skills

| Skill | Purpose |
|---|---|
| [`tim-ppt-design-system`](tim-ppt-design-system/) | Presentation design system: default "Clear Blue" palette, typography rules, 9 layout patterns, visual components, end-to-end production workflow, and independent QA rules |
| [`case-biweekly-report`](case-biweekly-report/) | Case biweekly executive report: turns emails, legal filings, and translations into structured executive briefings and slides using the PPT design system |
| [`ppt-native-relationship-diagrams`](ppt-native-relationship-diagrams/) | Native relationship diagrams: draws editable relationship, architecture, and flow diagrams using native `pptxgenjs` shapes, with connector geometry, labels, legends, table-height fixes, and per-slide thumbnail QA |

### Installation

Copy the desired skill folders into your agent's skills directory:

```bash
cp -R tim-ppt-design-system ~/.myagents/skills/
cp -R case-biweekly-report ~/.myagents/skills/
cp -R ppt-native-relationship-diagrams ~/.myagents/skills/
```

### Dependencies

- Node.js + `pptxgenjs` (`npm i pptxgenjs`)
- Python 3 + `python-pptx`
- macOS `qlmanage` for per-slide thumbnail QA (on Linux, use LibreOffice + `pdftoppm`)

### Notes

- "Tim" is the author attribution; all other case entities, amounts, docket numbers, and dates are fictional demo data.
- Contains no API keys, tokens, passwords, or real client/case data.
