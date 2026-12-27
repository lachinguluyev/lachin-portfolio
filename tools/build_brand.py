"""Favicon (the L cut from the wordmark, no new symbol) and share images."""
import os, glob
from PIL import Image, ImageDraw, ImageOps
R = os.path.join(os.path.dirname(os.path.abspath(__file__)), ".."); O = os.path.join(R, "site", "assets"); INK = (20, 20, 20)
L = [(0, 0), (0, 70), (39.625, 70), (39.625, 59.375), (11.875, 59.375), (11.875, 0)]
os.makedirs(f"{O}/brand", exist_ok=True); os.makedirs(f"{O}/og", exist_ok=True)
def icon(n):
    k = 8; im = Image.new("RGB", (n*k, n*k), INK); s = n*k*.56/70; ox, oy = (n*k - 39.625*s)/2, (n*k - 70*s)/2
    ImageDraw.Draw(im).polygon([(ox+x*s, oy+y*s) for x, y in L], fill="white"); im.resize((n, n), Image.LANCZOS).save(f"{O}/brand/icon-{n}.png")
for n in (32, 180, 192, 512): icon(n)
s = .56*64/70; d = "M" + "L".join(f"{(64-39.625*s)/2+x*s:.2f} {(64-70*s)/2+y*s:.2f}" for x, y in L) + "Z"
open(f"{O}/brand/icon.svg", "w").write(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><path fill="#141414" d="M0 0h64v64H0z"/><path fill="#fff" d="{d}"/></svg>')
def biggest(slug, key): return sorted(glob.glob(f"{O}/img/{slug}/{key}-*.webp"), key=lambda p: int(p.split("-")[-1][:-5]))[-1]
for slug in os.listdir(f"{O}/img"):
    if slug in ("pairs", "studio"): continue
    im = Image.open(biggest(slug, "1")).convert("RGB"); ImageOps.fit(im, (1200, 630), Image.LANCZOS, centering=(.5, .55)).save(f"{O}/og/{slug}.jpg", quality=86)
logo = Image.open(os.path.join(R, "..", "PROJECT1", "assets", "LOGO", "LACHIN-INTERIORS_Landscape_WhiteText_Transparent.png")).convert("RGBA")
logo = logo.crop(logo.getbbox()); w = 470; logo = logo.resize((w, round(w*logo.height/logo.width)), Image.LANCZOS)
im = ImageOps.fit(Image.open(biggest("mountain-house", "4")).convert("RGB"), (1200, 630), Image.LANCZOS, centering=(.3, .5)); im.paste(logo, (56, 56), logo); im.save(f"{O}/og/default.jpg", quality=88)
