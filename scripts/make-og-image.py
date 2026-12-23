"""Render the 1200x630 link-preview image (no photo) to public/og.png.

Warm paper style to match the site. Uses Georgia and Segoe UI, which ship with
Windows; pass other font paths with --serif / --sans on other systems.

Run from the repo root:  python scripts/make-og-image.py
"""
import argparse
from pathlib import Path

from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "public" / "og.png"

PAPER = (250, 250, 250)
INK = (26, 23, 20)
MUTED = (111, 106, 96)
ACCENT = (181, 74, 46)
DOT = (0, 0, 0, 70)
W, H = 1200, 630


def dotted_h(draw: ImageDraw.ImageDraw, y: int) -> None:
    for x in range(0, W, 6):
        draw.point((x, y), fill=DOT)


def dotted_v(draw: ImageDraw.ImageDraw, x: int) -> None:
    for y in range(0, H, 6):
        draw.point((x, y), fill=DOT)


def main() -> None:
    ap = argparse.ArgumentParser()
    ap.add_argument("--serif", default="C:/Windows/Fonts/georgia.ttf")
    ap.add_argument("--sans", default="C:/Windows/Fonts/segoeui.ttf")
    args = ap.parse_args()

    img = Image.new("RGBA", (W, H), PAPER + (255,))
    d = ImageDraw.Draw(img, "RGBA")

    # editorial grid frame, like the site's dotted column lines
    left, right = 140, W - 140
    for x in (left, right):
        dotted_v(d, x)
    for y in (150, 470):
        dotted_h(d, y)
    for x in (left, right):
        for y in (150, 470):
            d.ellipse((x - 2, y - 2, x + 2, y + 2), fill=(0, 0, 0, 115))

    # initials badge
    d.ellipse((left + 40, 186, left + 136, 282), fill=INK)
    badge = ImageFont.truetype(args.serif, 40)
    d.text((left + 88, 234), "MA", font=badge, fill=PAPER, anchor="mm")

    serif = ImageFont.truetype(args.serif, 68)
    sans = ImageFont.truetype(args.sans, 30)
    small = ImageFont.truetype(args.sans, 24)

    d.text((left + 40, 300), "Hi, I\u2019m Mahmoud AbuAwd", font=serif, fill=INK)
    d.text((left + 40, 400), "AI / ML Engineer", font=sans, fill=MUTED)

    # location line with accent pin dot
    d.ellipse((left + 40, 514, left + 52, 526), fill=ACCENT)
    d.text((left + 64, 520), "Amman, Jordan  \u00b7  abuawd.com", font=small, fill=MUTED, anchor="lm")

    img.convert("RGB").save(OUT, optimize=True)
    print(f"wrote {OUT.relative_to(ROOT)}")


if __name__ == "__main__":
    main()
