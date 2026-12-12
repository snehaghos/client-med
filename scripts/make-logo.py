"""Draw the Sonoscan Hospital logo and its icon sizes."""
from PIL import Image, ImageDraw

BLUE = (23, 92, 221)      # #175cdd
DARK = (17, 35, 68)       # #112344
WHITE = (255, 255, 255)
S = 1024


def draw_logo(size_ratio=1.0, background="rounded"):
    """Rounded-square mark with a white heartbeat line."""
    img = Image.new("RGBA", (S, S), (0, 0, 0, 0))
    d = ImageDraw.Draw(img)

    # vertical blue gradient inside a rounded square
    radius = int(S * 0.22)
    mask = Image.new("L", (S, S), 0)
    ImageDraw.Draw(mask).rounded_rectangle([0, 0, S - 1, S - 1], radius=radius, fill=255)

    grad = Image.new("RGB", (S, S))
    gd = ImageDraw.Draw(grad)
    top, bottom = BLUE, DARK
    for y in range(S):
        t = y / (S - 1)
        gd.line(
            [(0, y), (S, y)],
            fill=(
                int(top[0] + (bottom[0] - top[0]) * t),
                int(top[1] + (bottom[1] - top[1]) * t),
                int(top[2] + (bottom[2] - top[2]) * t),
            ),
        )
    img.paste(grad, (0, 0), mask)

    # heartbeat line
    points = [(0.14, 0.56), (0.32, 0.56), (0.42, 0.30), (0.55, 0.74), (0.66, 0.44), (0.73, 0.56), (0.86, 0.56)]
    pts = [(x * S, y * S) for x, y in points]
    width = int(S * 0.075)
    d.line(pts, fill=WHITE, width=width, joint="curve")
    for x, y in (pts[0], pts[-1]):
        d.ellipse([x - width / 2, y - width / 2, x + width / 2, y + width / 2], fill=WHITE)

    return img


def write(path, size):
    draw_logo().resize((size, size), Image.LANCZOS).save(path)


write("public/assets/img/logo.webp", 512)
write("public/assets/img/logo.png", 512)
write("public/assets/img/apple-touch-icon.png", 180)
write("public/assets/img/favicon.png", 64)
print("logos written")
