import os
import sys
import types
from PIL import Image

# 1. Bypass numba DLL loading issue in pymatting
def make_mock():
    m = types.ModuleType('mock')
    m.estimate_alpha_cf = lambda *a, **k: None
    m.estimate_foreground_ml = lambda *a, **k: None
    m.stack_images = lambda *a, **k: None
    return m

sys.modules['pymatting'] = types.ModuleType('pymatting')
sys.modules['pymatting.alpha'] = types.ModuleType('pymatting.alpha')
sys.modules['pymatting.alpha.estimate_alpha_cf'] = make_mock()
sys.modules['pymatting.foreground'] = types.ModuleType('pymatting.foreground')
sys.modules['pymatting.foreground.estimate_foreground_ml'] = make_mock()
sys.modules['pymatting.util'] = types.ModuleType('pymatting.util')
sys.modules['pymatting.util.util'] = make_mock()

# 2. Configure model cache inside workspace
workspace_dir = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
model_dir = os.path.join(workspace_dir, ".u2net")
os.makedirs(model_dir, exist_ok=True)
os.environ["U2NET_HOME"] = model_dir
os.environ["POOCH_CACHE_DIR"] = model_dir
os.environ["REMBG_HOME"] = model_dir

print(f"Model cache configured at: {model_dir}")

from rembg import remove, new_session

input_path = os.path.join(workspace_dir, "public", "new-portrait.jpg")
print(f"Loading {input_path}...")
img = Image.open(input_path)
print(f"Image opened: size={img.size}, mode={img.mode}")

print("Initializing rembg session...")
session = new_session("u2net")

print("Extracting portrait and removing background...")
cutout = remove(img, session=session)

print(f"Cutout generated: size={cutout.size}, mode={cutout.mode}")

# Save to all required public targets
targets = [
    os.path.join(workspace_dir, "public", "profile-transparent-full.png"),
    os.path.join(workspace_dir, "public", "profile-transparent-full.webp"),
    os.path.join(workspace_dir, "public", "profile-transparent.png"),
    os.path.join(workspace_dir, "public", "profile-transparent.webp"),
    os.path.join(workspace_dir, "public", "maha-portrait.png"),
]

for t in targets:
    if t.endswith(".webp"):
        cutout.save(t, format="WEBP", quality=95)
    else:
        cutout.save(t, format="PNG")
    print(f"Saved: {t} ({os.path.getsize(t)} bytes)")

print("EXTRACTION COMPLETE SUCCESS!")
