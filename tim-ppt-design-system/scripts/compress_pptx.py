#!/usr/bin/env python3
"""把 pptx 内部 ZIP 改为 DEFLATE 压缩。

两个坑：
1. writestr 沿用 ZipInfo.compress_type，必须显式覆盖，否则仍是 STORE。
2. infolist() 返回的是 ZipFile 内部对象本身，直接改 compress_type 会污染
   读取路径（先改后读 → 用错误解压器 → zlib 报错）。必须先读数据、再拷副本改。
"""
import copy
import sys
import zipfile

src, dst = sys.argv[1], sys.argv[2]
zin = zipfile.ZipFile(src)
with zipfile.ZipFile(dst, "w") as zout:
    for item in zin.infolist():
        data = zin.read(item.filename)          # 先读（此时 compress_type 正确）
        info = copy.copy(item)                  # 拷副本，不动原对象
        info.compress_type = zipfile.ZIP_DEFLATED
        zout.writestr(info, data)
zin.close()

z = zipfile.ZipFile(dst)
stored = sum(1 for i in z.infolist() if i.compress_type == 0)
print(f"OK {dst}  条目={len(z.infolist())}  未压缩={stored}")
