"""Typeset new paper signs from the layout strings. No house photos are used."""

from PIL import Image, ImageFont, ImageDraw
import random, numpy as np
from pathlib import Path
import json

R = random.Random(481)
font = ImageFont.truetype("/usr/share/fonts/opentype/noto/NotoSerifCJK-Bold.ttc", 201, index=2)
im = Image.new("RGB", (2048, 2048), (168, 57, 37))
texts = sum(json.loads(Path("layout.json").read_text())["D"]["scrolls"], []) + ["福", "天地神位"]
d = ImageDraw.Draw(im)
for col, chars in enumerate(texts):
    x = col * 256
    d.rectangle((x + 11, 10, x + 244, 2037), outline=(197, 114, 61), width=4)
    for i, ch in enumerate(chars):
        glyph = Image.new("L", (256, 256))
        g = ImageDraw.Draw(glyph)
        g.text((128, 124), ch, font=font, anchor="mm", fill=242)
        if col in [2, 5]:
            glyph = glyph.rotate(-90)
        h = 2048 // len(chars)
        im.paste(
            (29, 19, 14),
            (x, round(i * 2048 / len(chars)), x + 256, round(i * 2048 / len(chars)) + h),
            glyph.rotate(R.uniform(-2, 2)).resize((256, h)),
        )
for i in range(22500):
    x, y = R.randrange(2048), R.randrange(2048)
    d.line((x, y, x + R.randint(-1, 1), y + R.randint(0, 7)), fill=(R.randint(90, 215), 71, 30))
im.save("maps/paper.jpg", quality=96)
