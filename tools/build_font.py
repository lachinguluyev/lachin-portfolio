"""Jost Variable -> 'LI Jost' (wght 300-500) with a real schwa (Ə ə) for Azerbaijani.
Jost has no U+0259 / U+018F. ə is the font's own 'e' turned 180 degrees; Ə is the same form at cap height,
taken from a lighter weight so its strokes match the other capitals.
Usage: python build_font.py <Jost-Variable.ttf> <out.woff2>     (needs fonttools + brotli)"""
import sys, copy
from fontTools.ttLib import TTFont
from fontTools.ttLib.tables._g_l_y_f import Glyph, GlyphCoordinates
from fontTools.ttLib.tables.TupleVariation import TupleVariation
from fontTools.varLib import instancer
from fontTools import subset

src, out = sys.argv[1], sys.argv[2]
LO, DEF, HI = 300, 400, 500

def inst(w):
    return instancer.instantiateVariableFont(TTFont(src), {"wght": w}, inplace=False)

base = TTFont(src)
ax = base["fvar"].axes[0]
print("axis", ax.axisTag, ax.minValue, ax.defaultValue, ax.maxValue)
cache = {}
def at(w):
    if w not in cache: cache[w] = inst(w)
    return cache[w]

def pts(font, g):
    c = font["glyf"][font.getBestCmap()[ord(g)]]
    return list(c.coordinates), list(c.flags), list(c.endPtsOfContours)

def stem(font):                       # vertical stem of 'l'
    xs = [p[0] for p in pts(font, "l")[0]]
    return max(xs) - min(xs)

def bounds(co):
    ys = [p[1] for p in co]; return min(ys), max(ys)

def turned(w, cap=False):
    """points of the turned e at weight w -> (coords, advance)"""
    f = at(w); co, *_ = pts(f, "e"); adv = f["hmtx"][f.getBestCmap()[ord("e")]][0]
    y0, y1 = bounds(co)
    if not cap:
        return [(adv - x, y0 + y1 - y) for x, y in co], adv
    oy = [p[1] for p in pts(f, "O")[0]]; k = (max(oy) - min(oy)) / (y1 - y0)
    target = stem(f) * 1.04
    lo, hi = ax.minValue, w        # find lighter weight whose scaled stem matches
    for _ in range(9):
        m = (lo + hi) / 2
        if stem(at(round(m))) * k < target: lo = m
        else: hi = m
    f2 = at(round((lo + hi) / 2)); co, *_ = pts(f2, "e"); adv = f2["hmtx"][f2.getBestCmap()[ord("e")]][0]
    y0, y1 = bounds(co); k = (max(oy) - min(oy)) / (y1 - y0); b = min(oy)
    print(f"  cap schwa @{w}: scale {k:.3f}, source weight {round((lo+hi)/2)}")
    return [((adv - x) * k, (y1 - y) * k + b) for x, y in co], adv * k

vf = instancer.instantiateVariableFont(TTFont(src), {"wght": (LO, DEF, HI)})
_, flags, ends = pts(vf, "e")
glyf, gvar, hmtx, order = vf["glyf"], vf["gvar"], vf["hmtx"], vf.getGlyphOrder()

def add(name, code, cap):
    P = {w: turned(w, cap) for w in (LO, DEF, HI)}
    g = Glyph(); g.numberOfContours = len(ends); g.endPtsOfContours = list(ends)
    g.coordinates = GlyphCoordinates([(round(x), round(y)) for x, y in P[DEF][0]])
    g.flags = copy.copy(glyf[vf.getBestCmap()[ord("e")]].flags)
    from fontTools.ttLib.tables.ttProgram import Program
    g.program = Program(); g.program.fromBytecode(b"")
    vf.setGlyphOrder(vf.getGlyphOrder() + [name]) if name not in vf.getGlyphOrder() else None
    glyf.glyphs[name] = g; glyf.glyphOrder = vf.getGlyphOrder()
    g.recalcBounds(glyf); hmtx.metrics[name] = (round(P[DEF][1]), g.xMin)
    tv = []
    for w, reg in ((LO, (-1, -1, 0)), (HI, (0, 1, 1))):
        d = [(round(a[0] - b[0]), round(a[1] - b[1])) for a, b in zip(P[w][0], P[DEF][0])]
        d += [(0, 0), (round(P[w][1] - P[DEF][1]), 0), (0, 0), (0, 0)]
        tv.append(TupleVariation({"wght": reg}, d))
    gvar.variations[name] = tv
    for t in vf["cmap"].tables:
        if t.isUnicode(): t.cmap[code] = name

cm = vf.getBestCmap()
print("native schwa:", 0x259 in cm, 0x18F in cm)
add("schwa", 0x259, False); add("Schwa", 0x18F, True)
if "HVAR" in vf: del vf["HVAR"]       # advances now come from gvar phantom points
for r in vf["name"].names:
    if r.nameID in (1, 3, 4, 6, 16): vf["name"].setName("LIJost" if r.nameID == 6 else "LI Jost", r.nameID, r.platformID, r.platEncID, r.langID)

for g in vf.getGlyphOrder():
    if g not in gvar.variations: gvar.variations[g] = []

o = subset.Options(); o.flavor = "woff2"; o.layout_features = ["kern", "liga", "mark", "mkmk", "ccmp", "locl", "tnum", "lnum"]; o.name_IDs = ["*"]
u = list(range(0x20, 0x17F)) + [0x18F, 0x259, 0x2B9, 0x2BC, 0x2013, 0x2014, 0x2018, 0x2019, 0x201A, 0x201C, 0x201D, 0x201E, 0x2022, 0x2026, 0x20AC, 0x2212]
s = subset.Subsetter(o); s.populate(unicodes=u); s.subset(vf); subset.save_font(vf, out, o)
f = TTFont(out); have = f.getBestCmap()
print("missing:", [c for c in "ƏəIıİiĞğŞşÇçÖöÜüÄäß²°–—“”„’·&@" if ord(c) not in have])
import os; print(out, os.path.getsize(out) // 1024, "KB")
