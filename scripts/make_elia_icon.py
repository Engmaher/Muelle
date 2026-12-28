from pathlib import Path
from PIL import Image, ImageDraw, ImageFilter

ROOT = Path(__file__).resolve().parent.parent
OUTS = [
    ROOT / "assets" / "brand" / "elia.ico",
    ROOT / "apps" / "settings" / "src-tauri" / "icons" / "elia.ico",
]

def render(size: int) -> Image.Image:
    scale = 4
    n = size * scale
    image = Image.new("RGBA", (n, n), (0, 0, 0, 0))
    draw = ImageDraw.Draw(image)
    pad = int(n * 0.055)
    radius = int(n * 0.235)
    # Deep indigo-to-blue tile with a subtle cyan lower edge.
    for y in range(n):
        t = y / max(1, n - 1)
        color = (
            int(23 + 18 * t),
            int(35 + 34 * t),
            int(76 + 68 * t),
            255,
        )
        draw.line((pad, y, n - pad, y), fill=color)
    mask = Image.new("L", (n, n), 0)
    ImageDraw.Draw(mask).rounded_rectangle((pad, pad, n-pad, n-pad), radius=radius, fill=255)
    image.putalpha(mask)
    # Soft cyan halo behind the monogram.
    glow = Image.new("RGBA", (n, n), (0, 0, 0, 0))
    gd = ImageDraw.Draw(glow)
    cx, cy = n * .5, n * .51
    gd.ellipse((cx-n*.29, cy-n*.29, cx+n*.29, cy+n*.29), fill=(47, 209, 255, 80))
    glow = glow.filter(ImageFilter.GaussianBlur(n * .095))
    image = Image.alpha_composite(image, glow)
    d = ImageDraw.Draw(image)
    # A geometric, custom E monogram with rounded terminals.
    x0, x1 = n*.285, n*.715
    y0, y1 = n*.245, n*.755
    thickness = max(2, int(n*.105))
    white = (245, 250, 255, 255)
    d.rounded_rectangle((x0, y0, x0+thickness, y1), radius=thickness*.42, fill=white)
    d.rounded_rectangle((x0, y0, x1, y0+thickness), radius=thickness*.42, fill=white)
    d.rounded_rectangle((x0, cy-thickness*.48, x1-thickness*.15, cy+thickness*.48), radius=thickness*.42, fill=white)
    d.rounded_rectangle((x0, y1-thickness, x1, y1), radius=thickness*.42, fill=white)
    # Small luminous accent, distinctive at taskbar size.
    d.ellipse((n*.69, n*.17, n*.79, n*.27), fill=(94, 231, 255, 255))
    return image.resize((size, size), Image.Resampling.LANCZOS)

def main():
    frames = [render(s) for s in (16, 24, 32, 48, 64, 128, 256)]
    for path in OUTS:
        path.parent.mkdir(parents=True, exist_ok=True)
        frames[-1].save(path, format="ICO", sizes=[(s, s) for s in (16,24,32,48,64,128,256)], append_images=frames[:-1])
        print(f"Created {path}")

if __name__ == "__main__":
    main()
