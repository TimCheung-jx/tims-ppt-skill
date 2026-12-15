#!/usr/bin/env python3
"""逐页生成 pptx 的 QuickLook 缩略图，不启动 PowerPoint/Keynote。

用法：
    python3 render_pages.py deck.pptx qa/ [size]

原理：Quick Look 只显示第一页。对每一页，复制一份 pptx，把目标页移到
sldIdLst 第一位，另存临时文件后 qlmanage -t；看完删掉临时文件。
输出：qa/slide01.png ... qa/slideNN.png

依赖：macOS 的 qlmanage、python-pptx。
"""
import os
import subprocess
import sys

from pptx import Presentation


def render(src: str, outdir: str, size: int = 1600) -> None:
    src = os.path.abspath(src)
    outdir = os.path.abspath(outdir)
    os.makedirs(outdir, exist_ok=True)

    prs = Presentation(src)
    sld_id_lst = prs.slides._sldIdLst
    slides = list(sld_id_lst)
    print(f"slides={len(slides)}")

    for idx, sld in enumerate(slides, 1):
        sld_id_lst.remove(sld)
        sld_id_lst.insert(0, sld)
        tmp = os.path.join(outdir, f"page{idx:02d}.pptx")
        prs.save(tmp)
        try:
            subprocess.run(
                ["qlmanage", "-t", "-s", str(size), "-o", outdir, tmp],
                check=True, capture_output=True, text=True, timeout=120,
            )
            png = tmp + ".png"
            target = os.path.join(outdir, f"slide{idx:02d}.png")
            if os.path.exists(png):
                os.replace(png, target)
                print("rendered", target)
            else:
                print("MISSING", png)
        finally:
            if os.path.exists(tmp):
                os.remove(tmp)


def main() -> None:
    if len(sys.argv) < 3:
        print(__doc__.strip())
        raise SystemExit(2)
    size = int(sys.argv[3]) if len(sys.argv) > 3 else 1600
    render(sys.argv[1], sys.argv[2], size)


if __name__ == "__main__":
    main()
