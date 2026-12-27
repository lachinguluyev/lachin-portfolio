"""Reads originals from PROJECT1 (never writes there) -> site/assets/img/*.webp + src/images.json
   python build_images.py [only-slug]
Crops remove the old marks (LACHIN ARCHITECTS / LACHIN GULUYEV / LACHIN / Behance ribbons)."""
import os, sys, json, io
from concurrent.futures import ThreadPoolExecutor
from PIL import Image, ImageOps, ImageCms
Image.MAX_IMAGE_PIXELS = None
HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.dirname(HERE)
SRC = os.environ.get("LI_SRC", os.path.join(os.path.dirname(ROOT), "PROJECT1", "assets", "images"))
OUT = os.path.join(ROOT, "site", "assets", "img"); MAN = os.path.join(ROOT, "src", "images.json")
WIDTHS = [560, 960, 1500, 2200, 3000]
B = lambda keep: (0, 0, 1, keep)          # keep the top part only
WC, KB, SB, DL = "White City Apartment Baku/", "Knightsbridge Residence/", "SEA BREEZE VILLA/1-SB-VILLA", "Dream Land/Dream-Land-Interior"
SA, SBT, V, M = "Sumgayit 60kv apt/", "Sumgayit apartment - Built/", "VILLA 143/", "Mountain House/"
IMG = {
 "mountain-house": {"1": (M+"ps1.jpg", None), "2": (M+"ps2.jpg", B(.958)), "3": (M+"ps5.jpg", B(.958)), "4": (M+"ps4.jpg", None), "5": (M+"ps3.jpg", B(.958))},
 "white-city-apartment": {"1": (WC+"POST 1A.jpg", B(.946)), "2": (WC+"post 9.jpg", B(.946)), "3": (WC+"POST 2.jpg", B(.946)), "4": (WC+"POST 3.jpg", B(.946)), "5": (WC+"POST 5.jpg", B(.946)), "6": (WC+"POST 4.jpg", B(.946)), "7": (WC+"POST 6.jpg", B(.946)), "8": (WC+"POST 8.jpg", B(.946)), "9": (WC+"POST 7.jpg", B(.946)), "plan": (WC+"POST Plan.jpg", (.105, .12, .895, .885))},
 "knightsbridge-residence": {**{str(i): (KB+f"Knightsbridge{n}.jpg", None) for i, n in enumerate([1,7,2,3,6,4,8,9,5], 1)}, "strip": (KB+"FON.jpg", None)},
 "sea-breeze-villa": {"1": (SB+".jpg", B(.962)), "2": (SB+"-1.jpg", None), "3": (SB+"-2.jpg", None), "4": (SB+"-4.jpg", None), "5": (SB+"-3.jpg", None)},
 "dream-land-interior": {"1": (DL+"-3.jpg", B(.957)), "2": (DL+".jpg", B(.957)), "3": (DL+"-2.jpg", B(.957)), "4": (DL+"-4..jpg", B(.957)), "5": (DL+"-5.jpg", B(.957))},
 "sumgayit-apartment": {**{str(i): (SA+n+".jpg", None) for i, n in enumerate(["sumgayit-apt-5","sumgayit-apt-6","sumgayit-apt-7","sumgayit-apt-8","Sumgayit-apt-4","Sumgayit-apt-1","Sumgayit-apt-2","Sumgayit-apt-3","sumgayit-apt-9"], 1)}, "strip": (SA+"project---in-top-photo.jpg", None)},
 "sumgayit-built": {str(i): (SBT+f"{n}.jpg", None) for i, n in enumerate([3,9,2,8,4,1,5,6,7,10], 1)},
 "villa-143": {"1": (V+"RENDER 1.png", None), "2": (V+"zal 1.jpg", None), "3": (V+"metbex 1.jpg", None), "4": (V+"REAL 1.jpg", None), "5": (V+"ZAL.jpg", None), "6": (V+"metbex.jpg", None)},
 "sea-breeze-hotel": {str(i): (f"Sea breeze hotel/sea breeze hotel {i}.jpg", None) for i in (1,2,3)},
 "riviera": {"1": ("RIVIERA/SEA-BREEZE-RIVIERA-2.jpg", None), "2": ("RIVIERA/SEA-BREEZE-RIVIERA.jpg", None), "3": ("RIVIERA/SEA-BREEZE-RIVIERA-3.jpg", None)},
 "philadelphia": {"1": ("Philadelphia/philadelfia.jpg", None), "2": ("Philadelphia/philadelfia-3.jpg", None), "3": ("Philadelphia/philadelfia-2.jpg", None)},
 "miami-towers": {"1": ("Miami Towers/MIAMI TOWERS.jpg", None)},
 "swiss-archviz": {"1": ("Swiss Archviz/Camera 3.jpg", B(.952)), "2": ("Swiss Archviz/Camera 2.jpg", B(.952)), "3": ("Swiss Archviz/Camera 1.jpg", B(.952))},
 "farnsworth-house": {"1": ("Edith Farnsworth House/CHICAGO.jpg", (0, .09, 1, 1)), "2": ("Edith Farnsworth House/CHICAGO-1.jpg", None), "3": ("Edith Farnsworth House/CHICAGO-2.jpg", None)},
 "interactive-application": {"1": ("Interactive App/Ipad-Interactive.jpg", None), "2": ("Interactive App/REALTIME3.jpg", None), "3": ("Interactive App/REALTIME1.jpg", None), "4": ("Interactive App/REALTIME2.jpg", None)},
 "santafe-2025": {"1": ("Hyundai SantaFe/SANTA-FE.jpg", None), "2": ("Hyundai SantaFe/SANTA-FE-1.jpg", None), "3": ("Hyundai SantaFe/SANTA-FE-2.jpg", None), "4": ("Hyundai SantaFe/SANTA-FE-3.jpg", None), "5": ("Hyundai SantaFe/SANTA-FE-4.jpg", None)},
 "armoni-residence": {str(k): (os.path.join(ROOT, "src", "opening", f"{v:02d}.jpg"), None) for k, v in {1: 2, 2: 7, 3: 11, 4: 5, 5: 10, 6: 3, 7: 9, 8: 12, 9: 6, 10: 16, 11: 13, 12: 14, 13: 15}.items()},   # the same originals as the opening
 "opening": {str(i): (os.path.join(ROOT, "src", "opening", f"{i:02d}.jpg"), None) for i in range(1, 17)},   # first screen of the home page
 "press": {**{k: (os.path.join(ROOT, "src", "press", f), None) for k, f in {"tv": "azad-tv.jpg", "award": "design-award.png", "renderize": "renderize.jpg", "mamba": "black-mamba.png"}.items()}},   # About: awards and media
 "studio": {"portrait": ("LACHIN GULUYEV ABOUT.JPG", None), "tour": (os.path.join(ROOT, "src", "tour-still.jpg"), (.13, 0, 1, .87))},
}
# Same room, two states. Points are fractions of each image; the second image is fitted onto the first
# with one uniform scale + shift, then both are cut to the common area.
PAIR = {
 "sumgayit-kitchen": (SA+"sumgayit-apt-7.jpg", SBT+"2.jpg", (640,800), (600,800),
    [(344,180),(344,355),(345,527),(527,337),(122,335)], [(242,248),(235,404),(257,560),(397,400),(57,402)], None),
 "sumgayit-living": (SA+"sumgayit-apt-6.jpg", SBT+"9.jpg", (640,800), (600,800),
    [(95,183),(189,168),(282,583),(405,90),(405,597),(95,562)], [(62,222),(164,207),(257,592),(393,125),(393,623),(48,572)], None),
 "villa-exterior": (V+"REAL 1.jpg", V+"RENDER 1.png", (422,563), (422,563),
    [(38,162),(182,191),(36,350),(345,330),(176,345)], [(40,157),(195,191),(46,350),(356,338),(188,350)], None),
 "villa-kitchen": (V+"metbex.jpg", V+"metbex 1.jpg", (422,563), (422,563),
    [(171,227),(243,227),(171,314),(243,314),(86,160)], [(176,236),(250,236),(176,331),(250,331),(88,176)], None),
 "mountain-living": (M+"screen1.png", M+"ps2.jpg", (424,565), (424,565),
    [(106,135),(405,405),(108,318)], [(81,148),(354,395),(82,312)], .955),
 "mountain-table": (M+"screen2.png", M+"ps3.jpg", (421,565), (424,565),
    [(189,197),(344,350),(91,375)], [(189,198),(348,352),(91,375)], .955),
}
srgb = ImageCms.createProfile("sRGB")
def load(rel):
    im = ImageOps.exif_transpose(Image.open(os.path.join(SRC, rel)))
    icc = im.info.get("icc_profile"); im = im.convert("RGB")
    if icc:
        try: im = ImageCms.profileToProfile(im, ImageCms.ImageCmsProfile(io.BytesIO(icc)), srgb, outputMode="RGB")
        except Exception as e: print("icc", rel, e)
    return im
def save(im, slug, key, q=80):
    os.makedirs(os.path.join(OUT, slug), exist_ok=True); w, h = im.size
    ws = [x for x in WIDTHS if x < w * .92] + ([w] if w <= 3000 else [])
    for x in ws:
        r = im if x == w else im.resize((x, round(h * x / w)), Image.LANCZOS)
        r.save(os.path.join(OUT, slug, f"{key}-{x}.webp"), quality=q, method=5)
    return {"w": w, "h": h, "s": ws}
def one(a):
    slug, key, (rel, crop) = a; im = load(rel); w, h = im.size
    if crop: im = im.crop((round(crop[0]*w), round(crop[1]*h), round(crop[2]*w), round(crop[3]*h)))
    return slug, key, save(im, slug, key, 88 if key == "plan" else 80)
def pair(a):
    name, (ra, rb, da, db, pa, pb, keep) = a; A, B_ = load(ra), load(rb)
    if keep: B_ = B_.crop((0, 0, B_.width, round(B_.height * keep)))
    B0 = load(rb).size
    P = [(x/da[0]*A.width, y/da[1]*A.height) for x, y in pa]; Q = [(x/db[0]*B0[0], y/db[1]*B0[1]) for x, y in pb]
    n = len(P); mp = [sum(c)/n for c in zip(*P)]; mq = [sum(c)/n for c in zip(*Q)]
    s = sum((p[0]-mp[0])*(q[0]-mq[0])+(p[1]-mp[1])*(q[1]-mq[1]) for p, q in zip(P, Q)) / sum((q[0]-mq[0])**2+(q[1]-mq[1])**2 for q in Q)
    tx, ty = mp[0]-s*mq[0], mp[1]-s*mq[1]                 # B -> A pixels
    x0, y0, x1, y1 = max(0, tx), max(0, ty), min(A.width, tx+s*B_.width), min(A.height, ty+s*B_.height)
    err = max(((s*q[0]+tx-p[0])**2+(s*q[1]+ty-p[1])**2)**.5 for p, q in zip(P, Q)) / A.width
    a_ = A.crop((round(x0), round(y0), round(x1), round(y1)))
    b_ = B_.crop((round((x0-tx)/s), round((y0-ty)/s), round((x1-tx)/s), round((y1-ty)/s)))
    W = min(1500, max(a_.width, b_.width)); H = round(W * a_.height / a_.width)
    a_, b_ = a_.resize((W, H), Image.LANCZOS), b_.resize((W, H), Image.LANCZOS)
    print(f"pair {name}: scale {s:.3f}  max error {err*100:.1f}% of width  -> {W}x{H}")
    return "pairs", {name+"-a": save(a_, "pairs", name+"-a"), name+"-b": save(b_, "pairs", name+"-b")}
if __name__ == "__main__":
    only = sys.argv[1] if len(sys.argv) > 1 else None
    man = json.load(open(MAN)) if os.path.exists(MAN) else {}
    jobs = [(s, k, v) for s, d in IMG.items() if not only or s == only for k, v in d.items()]
    with ThreadPoolExecutor(8) as ex:
        for s, k, r in ex.map(one, jobs): man.setdefault(s, {})[k] = r
        if not only or only == "pairs":
            for s, r in ex.map(pair, PAIR.items()): man.setdefault(s, {}).update(r)
    # the floor plan as white lines on transparency, so it can lie on any dark wall
    if not only or only == "white-city-apartment":
        p = os.path.join(OUT, "white-city-apartment"); g = Image.open(os.path.join(p, "plan-1580.webp")).convert("L")
        w = Image.new("RGBA", g.size, (255, 255, 255, 0)); w.putalpha(ImageOps.invert(g).point(lambda v: 0 if v < 14 else min(255, int(v * 1.15))))
        w.save(os.path.join(p, "plan-line.webp"), quality=90, method=6)
    json.dump(man, open(MAN, "w"), indent=1)
    n = sum(len(f) for _, _, f in os.walk(OUT)); t = sum(os.path.getsize(os.path.join(d, x)) for d, _, f in os.walk(OUT) for x in f)
    print(len(jobs), "images,", n, "files,", t // 1048576, "MB")
