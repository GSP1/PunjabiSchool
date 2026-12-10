#!/usr/bin/env python3
"""Build the end-of-lesson writing activity into every lesson.

For each lesson in ../../lessons this script:
  1. reads the words inside the lesson's `const ACTIVITY = {` ... `// END ACTIVITY` block,
  2. shapes every Gurmukhi string found there with HarfBuzz, using the lessons' own font
     (Baloo Paaji 2), and turns each letter into an SVG outline,
  3. writes those outlines into the lesson between the WRITING GLYPHS markers, together with
     the shared CSS and JS from activity.css / activity.js (between the WRITING ACTIVITY markers).

The letters are stored as outlines so they always sit exactly on the handwriting lines and look
the same with or without internet. Run it again after changing any word in an ACTIVITY block:

    pip install uharfbuzz fonttools brotli
    npm pack @fontsource/baloo-paaji-2 && tar xzf fontsource-baloo-paaji-2-*.tgz
    python3 tools/writing/build.py path/to/package/files

(The last argument is the folder holding baloo-paaji-2-gurmukhi-500-normal.woff and
baloo-paaji-2-latin-500-normal.woff.) A word that is not built is still shown, in the
browser's font, so a quick edit in Notepad never breaks the lesson.
"""
import io, json, os, re, sys, unicodedata
import uharfbuzz as hb
from fontTools.ttLib import TTFont
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
from fontTools.pens.boundsPen import BoundsPen

HERE = os.path.dirname(os.path.abspath(__file__))
LESSONS = os.path.normpath(os.path.join(HERE, '..', '..', 'lessons'))
WEIGHT = 500
GURMUKHI = re.compile(r'[\u0A00-\u0A7F]')
DIGITS = '੦੧੨੩੪੫੬੭੮੯0123456789'


class Font:
    def __init__(self, path):
        tt = TTFont(path)
        tt.flavor = None
        buf = io.BytesIO(); tt.save(buf)
        self.tt = TTFont(io.BytesIO(buf.getvalue()))
        self.gs = self.tt.getGlyphSet()
        self.order = self.tt.getGlyphOrder()
        self.hb = hb.Font(hb.Face(hb.Blob(buf.getvalue())))

    def shape(self, text):
        b = hb.Buffer(); b.add_str(text); b.guess_segment_properties()
        b.cluster_level = hb.BufferClusterLevel.CHARACTERS   # marks keep their own cluster
        hb.shape(self.hb, b, {})
        return [(self.order[i.codepoint], i.cluster, p.x_advance, p.x_offset, p.y_offset)
                for i, p in zip(b.glyph_infos, b.glyph_positions)]

    def path(self, name):
        sp = SVGPathPen(self.gs, ntos=lambda v: str(round(v)))
        self.gs[name].draw(TransformPen(sp, (1, 0, 0, -1, 0, 0)))   # y down, baseline at 0
        bp = BoundsPen(self.gs); self.gs[name].draw(bp)
        b = bp.bounds or (0, 0, 0, 0)
        return sp.getCommands(), [round(b[0]), round(-b[3]), round(b[2]), round(-b[1])]


def clean(text):
    # nukta letters (ਸ਼ ਜ਼ ...) decompose, so they can be built as letter + dot; drop punctuation
    t = unicodedata.normalize('NFD', text)
    return re.sub(r'[!?,.।"“”]', '', t).strip()


def build_word(fonts, text, glyphs):
    """-> {w: advance, g: [[glyph, x, y, step]], s: [chars of each step]}"""
    t = clean(text)
    out, x, steps, char_step = [], 0, [], {}
    # split into runs: Latin digits use the Latin font, everything else Gurmukhi
    runs, cur = [], ''
    for ch in t:
        lat = ch.isascii()
        if cur and (cur[-1].isascii()) != lat:
            runs.append(cur); cur = ''
        cur += ch
    if cur: runs.append(cur)
    base = 0
    for run in runs:
        f = fonts['latin'] if run[0].isascii() else fonts['gurmukhi']
        for name, cl, adv, xo, yo in f.shape(run):
            ci = base + cl
            ch = t[ci]
            key = ('L:' if f is fonts['latin'] else '') + name
            if name not in ('space', '.notdef') and not ch.isspace():
                if key not in glyphs: glyphs[key] = f.path(name)
                if ci not in char_step:
                    char_step[ci] = len(steps); steps.append(ch)
                out.append([key, x + xo, -yo, char_step[ci]])
            x += adv
        base += len(run)
    # a step whose character made no glyph of its own (e.g. a nukta inside ਸ਼) joins the one before
    ordered = sorted(char_step.items())
    remap, labels = {}, []
    for ci, si in ordered:
        remap[si] = len(labels)
        labels.append(t[ci])
    # glue chars that produced no glyph onto the previous step's label (ਸ + ਼ -> ਸ਼)
    lab_by_char = {ci: remap[si] for ci, si in ordered}
    last = None
    for ci, ch in enumerate(t):
        if ci in lab_by_char: last = lab_by_char[ci]
        elif last is not None and not ch.isspace(): labels[last] += ch
    for g in out: g[3] = remap[g[3]]
    return {'w': x, 'g': out, 's': [unicodedata.normalize('NFC', l) for l in labels]}


def activity_strings(html):
    m = re.search(r'const ACTIVITY = \{(.*?)// END ACTIVITY', html, re.S)
    if not m: return []
    strs = re.findall(r"'([^'\\]*)'|\"([^\"\\]*)\"|`([^`\\$]*)`", m.group(1))
    found = []
    for s in strs:
        s = next(x for x in s if x is not None and x != '') if any(s) else ''
        if GURMUKHI.search(s) and s not in found: found.append(s)
    return found


def inject(html, start, end, block):
    pat = re.compile(re.escape(start) + r'.*?' + re.escape(end), re.S)
    if not pat.search(html): raise SystemExit(f'marker {start!r} not found')
    return pat.sub(lambda _: start + '\n' + block + '\n' + end, html)


def main():
    fontdir = sys.argv[1] if len(sys.argv) > 1 else os.path.join(HERE, 'fonts')
    fonts = {s: Font(os.path.join(fontdir, f'baloo-paaji-2-{s}-{WEIGHT}-normal.woff')) for s in ('gurmukhi', 'latin')}
    css = open(os.path.join(HERE, 'activity.css'), encoding='utf-8').read().strip()
    js = open(os.path.join(HERE, 'activity.js'), encoding='utf-8').read().strip()
    for fn in sorted(os.listdir(LESSONS)):
        if not fn.endswith('.html'): continue
        p = os.path.join(LESSONS, fn)
        html = open(p, encoding='utf-8').read()
        words = activity_strings(html)
        if not words: continue
        glyphs, data = {}, {}
        tokens = []
        for w in words + list(DIGITS):
            for tok in clean(w).split():   # each word is built on its own; phrases are put together in the page
                tok = unicodedata.normalize('NFC', tok)
                if tok not in tokens: tokens.append(tok)
        for tok in tokens:
            data[tok] = build_word(fonts, tok, glyphs)
        payload = json.dumps({'glyph': glyphs, 'word': data}, ensure_ascii=False, separators=(',', ':'))
        html = inject(html, '/* WRITING ACTIVITY CSS (built by tools/writing/build.py) */', '/* END WRITING ACTIVITY CSS */', css)
        html = inject(html, '/* WRITING ACTIVITY JS (built by tools/writing/build.py) */', '/* END WRITING ACTIVITY JS */',
                      js + '\n// letter outlines (Baloo Paaji 2) for the words on the writing board\nconst WGLYPHS = ' + payload + ';')
        open(p, 'w', encoding='utf-8').write(html)
        print(f'{fn}: {len(tokens)} words, {len(glyphs)} letter shapes, {len(payload) // 1024} KB')


if __name__ == '__main__':
    main()
