from PIL import Image
import numpy as np

# Load transparent image
img = Image.open('public/profile-transparent.png')
w, h = img.size
print(f"Loaded transparent image: {w}x{h}")

# Composite onto pure white background
white_bg = Image.new("RGBA", (w, h), (255, 255, 255, 255))
white_comp = Image.alpha_composite(white_bg, img)
white_comp.convert("RGB").save("scratch/test_white.jpg", quality=90)

# Composite onto dark blue/navy background (like the portfolio)
dark_bg = Image.new("RGBA", (w, h), (6, 9, 19, 255))
dark_comp = Image.alpha_composite(dark_bg, img)
dark_comp.convert("RGB").save("scratch/test_dark.jpg", quality=90)

print("Saved scratch/test_white.jpg and scratch/test_dark.jpg")
