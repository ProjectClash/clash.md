"""iPhone-framed slices with tap indicators for the guide's "three steps"
(docs/public/screenshots/guide/connect-*.webp).

Every image is the same 681x940 window of a framed iPhone (645-scale screen,
18px bezel): either the top of the phone, fading out at the bottom, or the
bottom of the phone, fading in at the top. A gray translucent tap dot marks
where to tap, like iOS "Show Touches".

Inputs are full-screen iPhone shots (any size with the 645x1398 aspect):
  RAW/<name>.png, e.g. iphone-zh-01-idle.png (Home before connecting),
  iphone-zh-02-add.png (Profiles with + open), iphone-zh-03.png (Proxies).
  A missing name ending in -01 is read from the site gallery webp.
Usage:
  RAW=<dir of full-screen pngs> python3 scripts/compose-guide-steps.py <out dir> [1b 2b ...]
  SET=chain RAW=<dir> python3 scripts/compose-guide-steps.py <out dir>   (proxy-chain guide)
  SET=udp RAW=<dir> python3 scripts/compose-guide-steps.py <out dir>     (UDP Fallback guide, four languages)
Tap-dot positions are in 645x1398 screen points; check them against each new
shot before replacing the images. Requires Pillow.
"""
import os
import pathlib

import sys
from PIL import Image, ImageChops, ImageDraw, ImageFilter

OUT = sys.argv[1]
if not os.environ.get('RAW'):
    sys.exit('error: RAW is not set (the directory of full-screen iPhone pngs; see the usage above)')
RAW = os.environ['RAW'].rstrip('/') + '/'
GAL = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'docs/public/screenshots/platforms/ios/gallery/')
SW, SH = 645, 1398       # screen, 645-scale
BZ = 18                  # bezel
DW, DH = SW + 2 * BZ, SH + 2 * BZ
VIEW = 940               # visible window height
FADE = 150
SHORT = 40
SS = 3                   # supersampling for vector bits


def screen(name):
    path = pathlib.Path(f'{RAW}{name}.png')
    if not path.exists():
        # Home was only in the gallery at half size until the iOS lane retook it.
        return Image.open(f'{GAL}{name}.webp').convert('RGB')
    return Image.open(path).convert('RGB').resize((SW, SH), Image.LANCZOS)


def tap(layer, x, y):
    """Tap dot: see-through gray disc with a white rim and a faint ripple (supersampled)."""
    r, rr = 25 * SS, 39 * SS
    shadow = Image.new('RGBA', layer.size, (0, 0, 0, 0))
    ImageDraw.Draw(shadow).ellipse([x - r, y - r + 3 * SS, x + r, y + r + 3 * SS], fill=(0, 0, 0, 60))
    layer.alpha_composite(shadow.filter(ImageFilter.GaussianBlur(6 * SS)))
    # Draw on its own layer: ImageDraw writes RGBA values instead of blending them.
    dot = Image.new('RGBA', layer.size, (0, 0, 0, 0))
    d = ImageDraw.Draw(dot)
    d.ellipse([x - rr, y - rr, x + rr, y + rr], outline=(60, 60, 67, 70), width=3 * SS)
    d.ellipse([x - r, y - r, x + r, y + r], fill=(60, 60, 67, 78), outline=(255, 255, 255, 240), width=3 * SS)
    layer.alpha_composite(dot)


def device(name, dot):
    big = Image.new('RGBA', (DW * SS, DH * SS), (0, 0, 0, 0))
    d = ImageDraw.Draw(big)
    # Frame: titanium edge, black bezel.
    d.rounded_rectangle([0, 0, DW * SS - 1, DH * SS - 1], radius=100 * SS, fill=(142, 142, 147, 255))
    d.rounded_rectangle([3 * SS, 3 * SS, DW * SS - 1 - 3 * SS, DH * SS - 1 - 3 * SS], radius=97 * SS, fill=(29, 29, 31, 255))
    # Screen with rounded corners.
    scr = screen(name).resize((SW * SS, SH * SS), Image.LANCZOS).convert('RGBA')
    mask = Image.new('L', scr.size, 0)
    ImageDraw.Draw(mask).rounded_rectangle([0, 0, scr.width - 1, scr.height - 1], radius=82 * SS, fill=255)
    big.paste(scr, (BZ * SS, BZ * SS), mask)
    # Dynamic Island, centred on the status bar.
    cx, cy = DW * SS // 2, (BZ + 42) * SS
    d.rounded_rectangle([cx - 94 * SS, cy - 27 * SS, cx + 94 * SS, cy + 27 * SS], radius=27 * SS, fill=(0, 0, 0, 255))
    if dot:
        tap(big, (BZ + dot[0]) * SS, (BZ + dot[1]) * SS)
    return big.resize((DW, DH), Image.LANCZOS)


def window(dev, end):
    """Top ('top') or bottom ('bottom') part of the device, cut edge faded out.
    A number is the device row a middle cut starts at: both cut edges fade,
    the bottom one over SHORT rows so it can end in a gap between cards."""
    top = {'top': 0, 'bottom': DH - VIEW}.get(end, end)
    im = dev.crop((0, top, DW, top + VIEW))
    alpha = im.getchannel('A')
    ramp = Image.new('L', im.size, 255)
    rd = ImageDraw.Draw(ramp)
    edges = {'top': [('bottom', FADE)], 'bottom': [('top', FADE)]}.get(end, [('top', FADE), ('bottom', SHORT)])
    for side, n in edges:
        for i in range(n):
            v = int(255 * (i / n) ** 1.5)
            y = VIEW - 1 - i if side == 'bottom' else i
            rd.line([(0, y), (DW, y)], fill=v)
    im.putalpha(ImageChops.multiply(alpha, ramp))
    return im


# SET=chain composes the proxy-chain guide (docs/guide/proxy-chain.md) from
# RAW/chain-<lang>-<step>.png; dots and crop ends are set per shot after
# looking at each one.
CHAIN = {
    '1a': ((506, 152), 'top'),   # ⊕ on Proxies
    '1b': ((76, 636), 'top'),    # New Proxy Chain row (its icon)
    '2a': ((500, 628), 'top'),   # Exit Node: Choose Node
    '2b': ((561, 166), 'top'),   # Done
    '3a': ((74, 812), 'top'),    # the chain in PROXY (its check)
    '3b': (None, 326),           # Rules down to External IP; ends in the gap above the traffic card
}
# SET=udp composes the UDP Fallback guide (docs/guide/udp-fallback.md) from
# RAW/udp-<lang>-<step>.png. Rows sit lower where the text above them wraps, so
# each language has its own heights: Client Settings on More (its icon), the
# UDP Fallback row, and Reject QUIC, the last two between label and value.
UDP = {'zh': (1162, 410, 434), 'en': (1162, 434, 458), 'ja': (1162, 434, 458), 'ru': (1190, 458, 458)}
SET = os.environ.get('SET', 'connect')
LANGS = [('zh', '-zh'), ('en', '')] + ([('ja', '-ja'), ('ru', '-ru')] if SET == 'udp' else [])

for lang, sfx in LANGS:
    idle, live = f'iphone{sfx}-01-idle', f'iphone{sfx}-01'
    if SET == 'chain':
        shots = {k: (f'chain-{lang}-{k}', dot, end) for k, (dot, end) in CHAIN.items()}
    elif SET == 'udp':
        more, row, quic = UDP[lang]
        shots = {
            '1a': (f'udp-{lang}-1a', (76, more), 'bottom'),   # Client Settings on More
            '1b': (f'udp-{lang}-1b', (400, row), 'top'),      # UDP Fallback, still Off
            '2a': (f'udp-{lang}-2a', (400, quic), 'top'),     # Reject QUIC, checked
            '2b': (f'udp-{lang}-2b', None, 'top'),            # UDP Fallback shows Reject QUIC
        }
    else:
        # 1.0.22 shots: idle = website home-idle.png, -02-add = website
        # profiles-add-menu.png, -03 and -01 = App Store 03 and 01.
        shots = {
            '1a': (idle, (322, 1307), 'bottom'),                  # the Profiles icon in the tab bar
            '1b': (f'iphone{sfx}-02-add', (302, 135), 'top'),     # the Paste Link icon in the + menu
            '2a': (idle, (540, 722), 'top'),                      # the Proxies card
            '2b': (f'iphone{sfx}-03', (330, 543), 'top'),         # Singapore 01 in PROXY
            '3a': (idle, (543, 157), 'top'),                      # START
            '3b': (live, None, 'top'),
        }
    out = {}
    only = sys.argv[2:]
    for k, (name, dot, end) in shots.items():
        if only and k not in only:
            continue
        out[k] = window(device(name, dot), end)
        out[k].save(f'{OUT}/{SET}-{k}-{lang}.webp', 'WEBP', quality=90, method=6)
    sheet = Image.new('RGB', (DW * len(out) + 40 * (len(out) - 1), VIEW), (245, 245, 247))
    for i, k in enumerate(out):
        sheet.paste(out[k], (i * (DW + 40), 0), out[k])
    sheet.save(f'{OUT}/sheet-{SET}-{lang}.png')
