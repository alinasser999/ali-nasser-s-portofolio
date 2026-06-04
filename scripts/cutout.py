"""One-off: lift Ali off the gray studio backdrop -> transparent PNG cutout."""
import sys
from rembg import remove, new_session
from PIL import Image

SRC = r"C:\Users\LENOVO\Downloads\ChatGPT Image Jun 4, 2026, 06_12_10 AM.png"
OUT = r"C:\Users\LENOVO\ali-nasser-portfolio\scripts\_cutout_raw.png"

img = Image.open(SRC).convert("RGBA")
print("input", img.size, flush=True)

# isnet-general-use gives the cleanest matte on people; alpha matting cleans hair.
session = new_session("isnet-general-use")
out = remove(
    img,
    session=session,
    alpha_matting=True,
    alpha_matting_foreground_threshold=240,
    alpha_matting_background_threshold=20,
    alpha_matting_erode_size=11,
)
out.save(OUT)
print("saved", OUT, out.size, flush=True)
