#!/usr/bin/env python3
"""把 pptx 每个表格的 graphicFrame 外框高度改成 a:tr h 之和。

背景：pptxgenjs addTable(rowH=...) 生成的 graphicFrame 外框 cy 常停在 1.0"，
Quick Look 会按外框把表格压扁，看起来没有重叠；PowerPoint/WPS 按 tr h
渲染，表格实际可能高很多，压住下方横条或页脚。

用法：
    python3 fix_table_frames.py in.pptx out.pptx
    python3 fix_table_frames.py in.pptx out.pptx --dry-run
"""
import sys
from pptx import Presentation
from pptx.oxml.ns import qn


def table_height_emu(table):
    total = 0
    for row in table.rows:
        h = row._tr.get("h")
        if h:
            total += int(h)
    return total


def main():
    if len(sys.argv) < 3:
        print(__doc__.strip())
        raise SystemExit(2)
    src, dst = sys.argv[1], sys.argv[2]
    dry = "--dry-run" in sys.argv[3:]

    prs = Presentation(src)
    fixed = 0
    for slide_no, slide in enumerate(prs.slides, 1):
        for shape in slide.shapes:
            if not shape.has_table:
                continue
            total = table_height_emu(shape.table)
            if total <= 0:
                continue
            ext = shape._element.find(".//" + qn("a:ext"))
            if ext is None:
                continue
            old = ext.get("cy")
            if not dry:
                ext.set("cy", str(total))
            fixed += 1
            print(
                f"slide {slide_no}: table frame cy {old} -> {total} "
                f"({total / 914400:.2f} in)"
            )

    if dry:
        print(f"[dry-run] {fixed} table frames would be fixed")
        return

    prs.save(dst)
    print(f"fixed {fixed} table frames -> {dst}")


if __name__ == "__main__":
    main()
