#!/usr/bin/env python3
"""输出 pptx 每页形状的坐标、尺寸、文字、填充类型，便于查重叠/压线。

用法：
    python3 dump_shapes.py deck.pptx > shapes.txt
"""
import sys
from pptx import Presentation
from pptx.oxml.ns import qn


def inches(v):
    return None if v is None else round(v / 914400, 2)


def main():
    if len(sys.argv) < 2:
        print(__doc__.strip())
        raise SystemExit(2)
    prs = Presentation(sys.argv[1])
    for slide_no, slide in enumerate(prs.slides, 1):
        print(f"===== slide {slide_no} =====")
        for idx, shape in enumerate(slide.shapes):
            text = ""
            if shape.has_text_frame:
                text = shape.text_frame.text.replace("\n", " / ")[:60]
            fill = None
            try:
                fill = shape.fill.type
            except Exception:
                pass
            print(
                f"[{idx:02d}] {shape.shape_type} "
                f"L={inches(shape.left)} T={inches(shape.top)} "
                f"W={inches(shape.width)} H={inches(shape.height)} "
                f"fill={fill} text={text!r}"
            )
            if shape.has_table:
                table = shape.table
                total = sum(int(r._tr.get("h")) for r in table.rows if r._tr.get("h"))
                ext = shape._element.find(".//" + qn("a:ext"))
                cy = ext.get("cy") if ext is not None else None
                print(
                    f"      table rows={len(table.rows)} cols={len(table.columns)} "
                    f"tr_h_sum={total} frame_cy={cy} "
                    f"({total / 914400:.2f} in)"
                )


if __name__ == "__main__":
    main()
