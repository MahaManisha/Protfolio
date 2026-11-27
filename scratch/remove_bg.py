import os
from PIL import Image
from rembg import remove, new_session

input_path = r"C:\Users\Maha Monisha\.gemini\antigravity\brain\8317b275-a143-4537-bcb8-be26df0ed800\.user_uploaded\media_1795248463120_51068cb3.jpg"

print(f"Reading input image: {input_path}")
img = Image.open(input_path)
print(f"Original size: {img.size}")

# Initialize session with u2net (or isnet-general-use)
session = new_session("u2net")
print("Removing background with rembg (u2net)...")
output = remove(img, session=session, alpha_matting=True, alpha_matting_foreground_threshold=240, alpha_matting_background_threshold=10)

# Save full body transparent PNG
full_out_path = r"public/profile-transparent-full.png"
output.save(full_out_path, "PNG")
print(f"Saved full transparent image to {full_out_path}")

# Also find bounding box of non-zero alpha to crop tight or check bounds
bbox = output.getbbox()
print(f"Non-transparent bounding box: {bbox}")

# Crop to the person with comfortable padding
cropped = output.crop((max(0, bbox[0] - 10), max(0, bbox[1] - 10), min(output.width, bbox[2] + 10), min(output.height, bbox[3] + 10)))
cropped_path = r"public/profile-transparent.png"
cropped.save(cropped_path, "PNG")
print(f"Saved cropped transparent portrait to {cropped_path} (size: {cropped.size})")

# Also save high-quality WebP versions for web performance
output.save(r"public/profile-transparent-full.webp", "WEBP", quality=95)
cropped.save(r"public/profile-transparent.webp", "WEBP", quality=95)

# Also copy to dist for instant production preview
dist_dir = r"dist"
if os.path.exists(dist_dir):
    cropped.save(os.path.join(dist_dir, "profile-transparent.png"), "PNG")
    cropped.save(os.path.join(dist_dir, "profile-transparent.webp"), "WEBP", quality=95)
    output.save(os.path.join(dist_dir, "profile-transparent-full.png"), "PNG")
    output.save(os.path.join(dist_dir, "profile-transparent-full.webp"), "WEBP", quality=95)
    print("Copied transparent assets to dist/")

print("Background removal complete successfully!")
