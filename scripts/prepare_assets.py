"""Optimize generated SONEX source photography without changing its visual content.
Usage: python scripts/prepare_assets.py <source-directory>
Requires Pillow. Source filenames are listed in the manifest below.
"""
from pathlib import Path
import json
import sys
from PIL import Image

SOURCES = json.loads(r'''{"hero-model":"exec-b4e86e4d-8e2c-4bed-8396-b5462569f144.png","product-black":"exec-39c9c463-7951-4522-a488-88e91219d2c8.png","product-silver":"exec-6d3ed909-3784-4745-93c2-268824554df8.png","product-cream":"exec-b9830d70-623d-4ac3-b4fe-e9b21306a14e.png","lifestyle-woman":"exec-f088807d-025d-4843-a4b7-ef91adc1726d.png","lifestyle-man":"exec-a6ca924a-2a03-4b22-a050-19459c9a47a3.png","lifestyle-banner":"exec-3797e411-30b1-4589-9cce-5d161cb2d720.png","headphone-detail":"exec-3a35ac8a-b3f6-4d96-9c63-9412ac882113.png","headphone-cta":"exec-ca72303e-0283-4935-bce2-0211f0042b07.png"}''')
root = Path(__file__).resolve().parents[1]
source = Path(sys.argv[1])
destination = root / "public" / "images"
destination.mkdir(parents=True, exist_ok=True)
manifest = {}
for name, filename in SOURCES.items():
    override = root / "src" / "assets" / "images" / (name + "-source.png")
    image_source = override if override.exists() else source / filename
    original = Image.open(image_source).convert("RGB")
    manifest[name] = {"source": image_source.name, "source_dimensions": list(original.size), "generated": not override.exists()}
    if override.exists():
        manifest[name]["provenance"] = "User-supplied replacement portrait"
    for width, suffix in [(640, "-640"), (960, "-960"), (1536, "")]:
        height = round(original.height * width / original.width)
        optimized = original.resize((width, height), Image.Resampling.LANCZOS)
        target = destination / (name + suffix + ".webp")
        optimized.save(target, "WEBP", quality=83 if name == "hero-model" else 80, method=6)
    print(name + ": optimized")
hero = Image.open(destination / "hero-model.webp")
hero.resize((1200, 800), Image.Resampling.LANCZOS).save(root / "public" / "og-image.webp", "WEBP", quality=80, method=6)
(root / "src" / "assets" / "images" / "manifest.json").write_text(json.dumps(manifest, indent=2), encoding="utf-8")
