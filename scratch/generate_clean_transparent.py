import os
import torch
import numpy as np
from PIL import Image, ImageFilter
from torchvision import transforms
from torchvision.models.segmentation import deeplabv3_resnet101, DeepLabV3_ResNet101_Weights

input_path = r"C:\Users\Maha Monisha\.gemini\antigravity\brain\8317b275-a143-4537-bcb8-be26df0ed800\.user_uploaded\media_1795248463120_51068cb3.jpg"

print(f"Loading image: {input_path}")
orig_img = Image.open(input_path).convert("RGB")
w, h = orig_img.size
img_np = np.array(orig_img)

# Transform for native full-res inference
transform = transforms.Compose([
    transforms.ToTensor(),
    transforms.Normalize(mean=[0.485, 0.456, 0.406], std=[0.229, 0.224, 0.225])
])
t = transform(orig_img).unsqueeze(0)

# Load cached weights (no download needed now!)
weights = DeepLabV3_ResNet101_Weights.DEFAULT
model = deeplabv3_resnet101(weights=weights).eval()

print("Executing full-resolution DeepLabV3 ResNet101 inference...")
with torch.no_grad():
    out = model(t)['out'][0]
    probs = torch.softmax(out, dim=0)
    person_prob = probs[15].cpu().numpy()

# Clean edge decontamination
r = img_np[:, :, 0].astype(np.float32)
g = img_np[:, :, 1].astype(np.float32)
b = img_np[:, :, 2].astype(np.float32)

# Detect foliage green: green significantly greater than red and blue
green_foliage = (g > r * 1.15) & (g > b * 1.15) & (g > 65)

# Adjust probability near boundaries: if pixel is clearly green foliage, penalize person prob
clean_prob = person_prob.copy()
clean_prob[green_foliage & (clean_prob < 0.85)] *= 0.2

# Generate smooth antialiased alpha map
# Strict thresholding with sub-pixel feathering
t_low = 0.35
t_high = 0.65
alpha_float = np.clip((clean_prob - t_low) / (t_high - t_low), 0.0, 1.0)
alpha_uint8 = (alpha_float * 255).astype(np.uint8)

alpha_img = Image.fromarray(alpha_uint8, mode='L')
# Delicate Gaussian blur for subpixel antialiasing
alpha_smooth = alpha_img.filter(ImageFilter.GaussianBlur(radius=0.9))

# Create RGBA
rgba = orig_img.convert("RGBA")
rgba.putalpha(alpha_smooth)

# Find bounding box
bbox = alpha_smooth.getbbox()
print(f"Bounding box: {bbox}")

# Pad and crop
pad = 16
crop_box = (
    max(0, bbox[0] - pad),
    max(0, bbox[1] - pad),
    min(w, bbox[2] + pad),
    min(h, bbox[3] + pad)
)
cropped = rgba.crop(crop_box)
print(f"Cropped dimensions: {cropped.size}")

# Save assets
out_paths = [
    r"public/profile-transparent.png",
    r"public/profile-transparent.webp",
    r"dist/profile-transparent.png",
    r"dist/profile-transparent.webp"
]

for p in out_paths:
    os.makedirs(os.path.dirname(p), exist_ok=True)
    if p.endswith(".png"):
        cropped.save(p, "PNG")
    elif p.endswith(".webp"):
        cropped.save(p, "WEBP", quality=95)
    print(f"Saved: {p}")

print("Clean background removal completed successfully!")
