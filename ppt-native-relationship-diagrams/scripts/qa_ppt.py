#!/usr/bin/env python3
"""逐页生成 pptx 的 Quick Look 缩略图，不激活 PowerPoint/Keynote。

用法：
    python3 qa_ppt.py deck.pptx qa/

输出：
    qa/slide01.pptx.png ... qa/slideNN.pptx.png

原理：Quick Look 只显示第一页。对每一页，复制一份 pptx，把目标页移到
sldIdLst 第一位，另存临时文件后 qlmanage -t；看完删掉临时文件。
"""
import os
import shutil
import subprocess
import sys
import tempfile

from pptx import Presentation


def make_preview(src, target_index, outdir):
    prs = Presentation(src)
    sld_ids = list(prs.slides._sldIdLst)
    if target_index >= len(sld_ids):
        return None
    target = sld_ids[target_index]
    prs.slides._sldIdLst.remove(target)
    prs.slides._sldIdLst.insert(0, target)

    fd, tmp_pptx = tempfile.mkstemp(suffix=".pptx", dir=outdir)
    os.close(fd)
    prs.save(tmp_pptx)
    try:
        subprocess.run(
            ["qlmanage", "-t", "-s", "1800", "-o", outdir, tmp_pptx],
            stdout=subprocess.DEVNULL,
            stderr=subprocess.DEVNULL,
            check=False,
        )
        produced = tmp_pptx + ".png"
        if os.path.exists(produced):
            final = os.path.join(outdir, f"slide{target_index + 1:02d}.pptx.png")
            shutil.move(produced, final)
            return final
        return None
    finally:
        if os.path.exists(tmp_pptx):
            os.remove(tmp_pptx)


def main():
    if len(sys.argv) < 2:
        print(__doc__.strip())
        raise SystemExit(2)
    src = sys.argv[1]
    outdir = sys.argv[2] if len(sys.argv) > 2 else "qa"
    os.makedirs(outdir, exist_ok=True)

    prs = Presentation(src)
    total = len(prs.slides)
    print(f"{src}: {total} slides -> {outdir}")
    for i in range(total):
        out = make_preview(src, i, outdir)
        print(f"  slide {i + 1:02d}: {'ok' if out else 'failed'}")
    print("done")


if __name__ == "__main__":
    main()
