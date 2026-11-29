#!/usr/bin/env python3
"""Re-export paper PDF figures from ../figures/ into website/assets/figures/ & posters."""

import os
import re
import subprocess

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PAPER_DIR = os.path.dirname(ROOT)
FIG_SRC = os.path.join(PAPER_DIR, "figures")
FIG_OUT = os.path.join(ROOT, "assets", "figures")
IMG_OUT = os.path.join(ROOT, "assets", "img")
POSTER_OUT = os.path.join(IMG_OUT, "posters")


def render_bbox_crop(pdf_path, page, out_path, device="png16m", dpi=280, pad=8):
    res = subprocess.run(
        ["gs", "-q", "-dNOPAUSE", "-dBATCH", f"-dFirstPage={page}", f"-dLastPage={page}", "-sDEVICE=bbox", pdf_path],
        capture_output=True,
        text=True,
        check=True,
    )
    m = re.search(r"%%HiResBoundingBox:\s*([\d.]+)\s+([\d.]+)\s+([\d.]+)\s+([\d.]+)", res.stderr)
    if not m:
        raise RuntimeError(f"Could not read bounding box for {pdf_path}")
    llx, lly, urx, ury = map(float, m.groups())
    llx = max(0.0, llx - pad)
    lly = max(0.0, lly - pad)
    urx += pad
    ury += pad
    w_px = int(round((urx - llx) * dpi / 72.0))
    h_px = int(round((ury - lly) * dpi / 72.0))
    subprocess.run(
        [
            "gs", "-q", "-dNOPAUSE", "-dBATCH",
            f"-dFirstPage={page}", f"-dLastPage={page}",
            f"-sDEVICE={device}", f"-r{dpi}", f"-g{w_px}x{h_px}",
            f"-sOutputFile={out_path}",
            "-c", f"<</Install {{-{llx:.2f} -{lly:.2f} translate}}>> setpagedevice",
            "-f", pdf_path,
        ],
        check=True,
    )
    print(f"Exported {os.path.relpath(out_path, ROOT)} ({w_px}x{h_px})")


def main():
    os.makedirs(FIG_OUT, exist_ok=True)
    os.makedirs(POSTER_OUT, exist_ok=True)

    render_bbox_crop(
        os.path.join(PAPER_DIR, "ailablogo.pdf"),
        1,
        os.path.join(IMG_OUT, "ailablogo.png"),
        device="pngalpha",
        dpi=300,
        pad=6,
    )

    for fname in sorted(os.listdir(FIG_SRC)):
        if not fname.endswith(".pdf"):
            continue
        base = fname[:-4]
        page = 2 if base == "sequence" else 1
        render_bbox_crop(
            os.path.join(FIG_SRC, fname),
            page,
            os.path.join(FIG_OUT, f"{base}.png"),
            device="png16m",
            dpi=260,
            pad=8,
        )


if __name__ == "__main__":
    main()
