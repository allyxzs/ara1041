#!/usr/bin/env python3
"""Generate assets/logo.svg, assets/print.png and assets/demo.gif (PIL).
Reflects the real UI: dark windy hill, teal accent, decision-trail cards."""
import math, os
from PIL import Image, ImageDraw, ImageFont

ROOT = os.path.join(os.path.dirname(__file__), "..")
ASSETS = os.path.join(ROOT, "assets")
os.makedirs(ASSETS, exist_ok=True)

BG, TEAL, MINT, CARD, MUTED = (4, 24, 21), (45, 212, 191), (236, 253, 245), (13, 51, 46), (153, 233, 223)

def font(size, bold=False):
    for p in ("/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf" if bold else
              "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf",):
        if os.path.exists(p):
            return ImageFont.truetype(p, size)
    return ImageFont.load_default()

LOGO = """<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 240">
<rect width="240" height="240" rx="52" fill="#06231f"/>
<path d="M0 196 Q 70 150 130 178 T 240 168 V240 H0 Z" fill="#0a3d34"/>
<g stroke="#2dd4bf" stroke-width="5" fill="none" stroke-linecap="round" opacity=".7">
<path d="M28 62 q34-14 68 0"/><path d="M44 86 q34-14 68 0"/></g>
<line x1="140" y1="190" x2="140" y2="105" stroke="#ccfbf1" stroke-width="9" stroke-linecap="round"/>
<path d="M140 105 l9-58 l9 58 Z M140 105 l54 30 l-62 6 Z M140 105 l-54 30 l62 6 Z" fill="#2dd4bf"/>
<circle cx="140" cy="105" r="10" fill="#ecfdf5"/></svg>
"""

def turbine(d, x, ground, h, angle):
    top = ground - h
    d.line([(x, ground), (x, top)], fill=(204, 251, 241), width=max(3, int(h // 22)))
    L = h * 0.42
    for k in range(3):
        a = angle + k * 2 * math.pi / 3
        tip = (x + L * math.sin(a), top - L * math.cos(a))
        side = (x + L * 0.16 * math.sin(a + 1.2), top - L * 0.16 * math.cos(a + 1.2))
        d.polygon([(x, top), tip, side], fill=TEAL)
    d.ellipse([x - 6, top - 6, x + 6, top + 6], fill=MINT)

def hill(d, w, h, angle):
    d.rectangle([0, 0, w, h], fill=BG)
    pts = [(x, h * .82 - 46 * math.sin(x / w * math.pi)) for x in range(0, w + 20, 20)]
    d.polygon(pts + [(w, h), (0, h)], fill=(10, 61, 52))
    pts2 = [(x, h * .92 - 26 * math.sin(x / w * math.pi + .6)) for x in range(0, w + 20, 20)]
    d.polygon(pts2 + [(w, h), (0, h)], fill=(6, 42, 35))
    for i, fx in enumerate((.26, .52, .78)):
        turbine(d, w * fx, h * .86 - 30 * math.sin(fx * math.pi), h * (.42 - i * .04), angle + i * 1.1)
    for yy in (.22, .32):
        d.arc([w * .05, h * yy, w * .3, h * yy + 40], 200, 340, fill=TEAL, width=3)

def card(d, box, title, lines):
    d.rounded_rectangle(box, 22, fill=CARD, outline=(45, 212, 191), width=1)
    d.text((box[0] + 22, box[1] + 16), title, font=font(21, True), fill=TEAL)
    y = box[1] + 56
    for label, val in lines:
        d.text((box[0] + 22, y), label, font=font(17), fill=MUTED)
        tw = d.textlength(val, font=font(17, True))
        d.text((box[2] - 22 - tw, y), val, font=font(17, True), fill=MINT)
        y += 34
        d.rounded_rectangle([box[0] + 22, y, box[2] - 22, y + 7], 4, fill=(20, 80, 72))
        d.rounded_rectangle([box[0] + 22, y, box[0] + 22 + (box[2] - box[0] - 44) * .62, y + 7], 4, fill=TEAL)
        y += 26

def print_png():
    W, H = 1280, 800
    img = Image.new("RGB", (W, H), BG); d = ImageDraw.Draw(img)
    d.rounded_rectangle([40, 34, 330, 70], 18, outline=TEAL, width=1)
    d.text((58, 42), "ARA 1041 · local & private", font=font(17, True), fill=TEAL)
    d.text((40, 86), "Wind Energy Guide", font=font(52, True), fill=MINT)
    d.text((40, 150), "Site → turbine → money: an honest estimate.", font=font(22), fill=MUTED)
    for i, t in enumerate(("EN", "PT", "ES")):
        x = 1010 + i * 78
        d.rounded_rectangle([x, 40, x + 66, 80], 20, fill=TEAL if i == 0 else CARD)
        d.text((x + 18, 49), t, font=font(19, True), fill=(4, 33, 28) if i == 0 else MINT)
    sub = Image.new("RGB", (1200, 250), BG); sd = ImageDraw.Draw(sub); hill(sd, 1200, 250, .7)
    img.paste(sub, (40, 196))
    card(d, (40, 470, 430, 750), "1 · The site", [("Mean wind (m/s)", "6.2"), ("Hub height (m)", "24")])
    card(d, (450, 470, 840, 750), "2 · The turbine", [("Rated power (kW)", "10"), ("Losses (%)", "8")])
    card(d, (860, 470, 1240, 750), "Your estimate", [("Net / year", "22,463 kWh"), ("Score", "79/100")])
    img.save(os.path.join(ASSETS, "print.png"))

def demo_gif():
    W, H, frames = 880, 495, []
    for f in range(30):
        wind = 3.5 + 5.5 * (f / 29)
        img = Image.new("RGB", (W, H), BG); d = ImageDraw.Draw(img)
        hill(d, W, 330, f * (0.25 + wind * 0.12))
        d.text((36, 30), "ARA 1041 · Wind Energy Guide", font=font(30, True), fill=MINT)
        d.rounded_rectangle([36, 356, W - 36, 448], 20, fill=CARD, outline=TEAL, width=1)
        d.text((58, 372), f"Mean wind  {wind:.1f} m/s", font=font(22, True), fill=MINT)
        d.rounded_rectangle([58, 412, W - 58, 424], 6, fill=(20, 80, 72))
        d.rounded_rectangle([58, 412, 58 + (W - 116) * (wind - 2) / 10, 424], 6, fill=TEAL)
        kwh = int(4200 + (wind - 3.5) ** 2.1 * 1150)
        d.text((36, 458), f"≈ {kwh:,} kWh/year net · educational estimate", font=font(20), fill=MUTED)
        frames.append(img)
    frames[0].save(os.path.join(ASSETS, "demo.gif"), save_all=True,
                   append_images=frames[1:], duration=110, loop=0)

if __name__ == "__main__":
    with open(os.path.join(ASSETS, "logo.svg"), "w") as fh:
        fh.write(LOGO)
    print_png(); demo_gif()
    print("assets: logo.svg print.png demo.gif")
