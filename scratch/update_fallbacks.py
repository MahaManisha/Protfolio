import os
from PIL import Image

trans_path = "public/profile-transparent.png"
img = Image.open(trans_path)
print(f"Loaded transparent image: {img.size}")

# Save to public and dist as PNG and WEBP
for folder in ["public", "dist"]:
    os.makedirs(folder, exist_ok=True)
    img.save(os.path.join(folder, "profile-transparent.png"), "PNG")
    img.save(os.path.join(folder, "profile-transparent.webp"), "WEBP", quality=95)
    
    # Also save as profile-portrait.png
    img.save(os.path.join(folder, "profile-portrait.png"), "PNG")
    
    # For .jpg fallbacks, composite over dark navy portfolio background (#060913)
    bg = Image.new("RGBA", img.size, (6, 9, 19, 255))
    comp = Image.alpha_composite(bg, img).convert("RGB")
    comp.save(os.path.join(folder, "profile-portrait.jpg"), "JPEG", quality=95)
    comp.save(os.path.join(folder, "profile.jpg"), "JPEG", quality=95)
    print(f"Updated all images in {folder}/")

print("All fallback images updated successfully with zero garden background!")
