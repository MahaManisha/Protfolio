import os
import urllib.request
import numpy as np
from PIL import Image, ImageFilter
import onnxruntime as ort

model_dir = os.path.expanduser("~/.u2net")
os.makedirs(model_dir, exist_ok=True)
model_path = os.path.join(model_dir, "u2net.onnx")

url = "https://github.com/danielgatis/rembg/releases/download/v0.0.0/u2net.onnx"

if not os.path.exists(model_path) or os.path.getsize(model_path) < 170000000:
    print(f"Downloading U2-Net ONNX model from {url}...")
    def report_progress(block_num, block_size, total_size):
        percent = (block_num * block_size / total_size) * 100
        if block_num % 500 == 0:
            print(f"Download progress: {percent:.1f}%")
    urllib.request.urlretrieve(url, model_path, report_progress)
    print(f"Model downloaded: {model_path} ({os.path.getsize(model_path)} bytes)")
else:
    print(f"Model already exists at {model_path} ({os.path.getsize(model_path)} bytes)")

print("Creating ONNX Runtime session...")
session = ort.InferenceSession(model_path, providers=['CPUExecutionProvider'])

input_image_path = r"C:\Users\Maha Monisha\.gemini\antigravity\brain\8317b275-a143-4537-bcb8-be26df0ed800\.user_uploaded\media_1795248463120_51068cb3.jpg"
print(f"Loading image: {input_image_path}")
orig_img = Image.open(input_image_path).convert("RGB")
orig_w, orig_h = orig_img.size
print(f"Original dimensions: {orig_w}x{orig_h}")

# U2-Net expects 320x320 normalized image
resized = orig_img.resize((320, 320), Image.Resampling.BILINEAR)
img_data = np.array(resized, dtype=np.float32) / 255.0
# Normalize: mean [0.485, 0.456, 0.406], std [0.229, 0.224, 0.225]
img_data = (img_data - np.array([0.485, 0.456, 0.406])) / np.array([0.229, 0.224, 0.225])
img_data = np.transpose(img_data, (2, 0, 1)) # (3, 320, 320)
img_data = np.expand_dims(img_data, axis=0).astype(np.float32) # (1, 3, 320, 320)

input_name = session.get_inputs()[0].name
print(f"Running U2-Net inference on {input_name}...")
outputs = session.run(None, {input_name: img_data})

# First output is d0 (the fused saliency map)
pred = outputs[0][0, 0, :, :] # (320, 320)
# Min-max normalization
pred = (pred - pred.min()) / (pred.max() - pred.min() + 1e-8)

# Resize mask back to original image size
mask_320 = Image.fromarray((pred * 255).astype(np.uint8), mode='L')
mask_full = mask_320.resize((orig_w, orig_h), Image.Resampling.BICUBIC)
mask_np = np.array(mask_full, dtype=np.float32) / 255.0

print(f"Mask stats - min: {mask_np.min():.3f}, max: {mask_np.max():.3f}, mean: {mask_np.mean():.3f}")

# Threshold & subpixel feathering
# Smooth edge transition between 0.35 and 0.65
alpha = np.clip((mask_np - 0.35) / (0.65 - 0.35), 0.0, 1.0)

# Check foliage and pavement to make sure zero background leak
orig_np = np.array(orig_img)
r = orig_np[:,:,0].astype(float)
g = orig_np[:,:,1].astype(float)
b = orig_np[:,:,2].astype(float)

# Distinct green foliage
is_foliage = (g > 65) & (g > r * 1.1) & (g > b * 1.1)
# Stone pavement (grey/yellowish background, outside the person's feet)
is_stone = (orig_np[:,:,1] > 80) & (orig_np[:,:,0] > 80) & (orig_np[:,:,2] > 80) & (np.abs(r - g) < 22) & (np.abs(g - b) < 22)

# Zero out background in dubious areas
alpha[is_foliage & (alpha < 0.85)] = 0.0

alpha_uint8 = (alpha * 255).astype(np.uint8)
alpha_img = Image.fromarray(alpha_uint8, mode='L')
# Delicate subpixel antialiasing
alpha_smooth = alpha_img.filter(ImageFilter.GaussianBlur(radius=0.75))

# Assemble transparent RGBA
rgba = orig_img.convert("RGBA")
rgba.putalpha(alpha_smooth)

# Find bounding box
bbox = alpha_smooth.getbbox()
print(f"U2-Net detected person bounding box: {bbox}")

# Crop with padding
pad = 12
crop_box = (
    max(0, bbox[0] - pad),
    max(0, bbox[1] - pad),
    min(orig_w, bbox[2] + pad),
    min(orig_h, bbox[3] + pad)
)
cropped = rgba.crop(crop_box)
print(f"Final cropped size: {cropped.size}")

# Save to public and dist
targets = [
    r"public/profile-transparent.png",
    r"public/profile-transparent.webp",
    r"dist/profile-transparent.png",
    r"dist/profile-transparent.webp"
]

for t in targets:
    if t.endswith(".png"):
        cropped.save(t, "PNG")
    elif t.endswith(".webp"):
        cropped.save(t, "WEBP", quality=95)
    print(f"Saved: {t}")

# Also composite test images
dark_bg = Image.new("RGBA", cropped.size, (6, 9, 19, 255))
dark_comp = Image.alpha_composite(dark_bg, cropped)
dark_comp.convert("RGB").save("scratch/u2net_dark_test.jpg", quality=95)
print("Saved scratch/u2net_dark_test.jpg for inspection!")
