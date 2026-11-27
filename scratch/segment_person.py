import os
import torch
import numpy as np
from PIL import Image, ImageFilter
from torchvision import transforms
from torchvision.models.segmentation import deeplabv3_resnet101, DeepLabV3_ResNet101_Weights

input_path = r"C:\Users\Maha Monisha\.gemini\antigravity\brain\8317b275-a143-4537-bcb8-be26df0ed800\.user_uploaded\media_1795248463120_51068cb3.jpg"

print(f"Reading input image: {input_path}")
orig_img = Image.open(input_path).convert("RGB")
w, h = orig_img.size
print(f"Image dimensions: {w} x {h}")

print("Loading DeepLabV3 ResNet101 segmentation model...")
weights = DeepLabV3_ResNet101_Weights.DEFAULT
model = deeplabv3_resnet101(weights=weights).eval()
print("Model loaded successfully!")

# Preprocessing
preprocess = weights.transforms()
input_tensor = preprocess(orig_img).unsqueeze(0)

print("Running segmentation inference...")
with torch.no_grad():
    output = model(input_tensor)['out'][0]
    
# Softmax probabilities
probs = torch.softmax(output, dim=0)
person_prob = probs[15].cpu().numpy() # Class 15 is person

# Resize probability map back to original dimensions
prob_img = Image.fromarray((person_prob * 255).astype(np.uint8), mode='L')
prob_full = prob_img.resize((w, h), Image.Resampling.BILINEAR)
prob_np = np.array(prob_full, dtype=np.float32) / 255.0

print(f"Person prob min: {prob_np.min()}, max: {prob_np.max()}, mean: {prob_np.mean()}")

# Create alpha mask with smooth edge feathering
# Values > 0.6 are solid foreground, < 0.2 are solid background, [0.2, 0.6] is smooth transition
alpha = np.clip((prob_np - 0.2) / (0.6 - 0.2), 0.0, 1.0)
alpha = (alpha * 255).astype(np.uint8)

alpha_img = Image.fromarray(alpha, mode='L')
# Smooth mask edges slightly with Gaussian blur
alpha_smoothed = alpha_img.filter(ImageFilter.GaussianBlur(radius=1.5))

# Combine with original RGB to create RGBA
orig_rgba = orig_img.convert("RGBA")
orig_rgba.putalpha(alpha_smoothed)

# Save full body transparent PNG
full_out_path = r"public/profile-transparent-full.png"
orig_rgba.save(full_out_path, "PNG")
print(f"Saved full transparent image: {full_out_path}")

# Find bounding box of person
bbox = alpha_smoothed.getbbox()
print(f"Person bounding box: {bbox}")

# Crop to the person with 20px padding
if bbox:
    pad = 20
    crop_box = (
        max(0, bbox[0] - pad),
        max(0, bbox[1] - pad),
        min(w, bbox[2] + pad),
        min(h, bbox[3] + pad)
    )
    cropped = orig_rgba.crop(crop_box)
    cropped_path = r"public/profile-transparent.png"
    cropped.save(cropped_path, "PNG")
    print(f"Saved cropped transparent portrait: {cropped_path} (size: {cropped.size})")

    # Also save high performance WebP
    cropped.save(r"public/profile-transparent.webp", "WEBP", quality=95)
    orig_rgba.save(r"public/profile-transparent-full.webp", "WEBP", quality=95)

    # Copy to dist for instant production preview
    dist_dir = r"dist"
    if os.path.exists(dist_dir):
        cropped.save(os.path.join(dist_dir, "profile-transparent.png"), "PNG")
        cropped.save(os.path.join(dist_dir, "profile-transparent.webp"), "WEBP", quality=95)
        orig_rgba.save(os.path.join(dist_dir, "profile-transparent-full.png"), "PNG")
        orig_rgba.save(os.path.join(dist_dir, "profile-transparent-full.webp"), "WEBP", quality=95)
        print("Copied transparent assets to dist/")

print("Background removal finished successfully!")
