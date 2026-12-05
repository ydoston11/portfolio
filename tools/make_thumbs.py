"""Make certificate thumbnails for the Training section.

Put each Udemy certificate PDF in a folder, named <certificate_id>.pdf
(e.g. UC-d52f11d7-ae5d-459c-b8bd-8670a228298c.pdf), then run:

    pip install pymupdf pillow
    python tools/make_thumbs.py path/to/pdfs

Writes public/assets/certs/<certificate_id>.webp — first page, 640 px wide, WebP quality 72.
"""
import sys, pathlib, io
import fitz                      # PyMuPDF
from PIL import Image

src = pathlib.Path(sys.argv[1] if len(sys.argv) > 1 else ".")
out = pathlib.Path(__file__).resolve().parent.parent / "public" / "assets" / "certs"
out.mkdir(parents=True, exist_ok=True)

for pdf in sorted(src.glob("UC-*.pdf")):
    page = fitz.open(pdf)[0]
    zoom = 1280 / page.rect.width                     # render at 2x, then downscale for sharpness
    pix = page.get_pixmap(matrix=fitz.Matrix(zoom, zoom), alpha=False)
    img = Image.open(io.BytesIO(pix.tobytes("png"))).convert("RGB")
    img = img.resize((640, round(img.height * 640 / img.width)), Image.LANCZOS)
    dest = out / f"{pdf.stem}.webp"
    img.save(dest, "WEBP", quality=72, method=6)
    print(f"{dest.name}  {img.width}x{img.height}  {dest.stat().st_size // 1024} KB")
