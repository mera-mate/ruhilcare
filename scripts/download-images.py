#!/usr/bin/env python3
"""Download Ruhil Care images from Lovable preview CDN into assets/images/."""
from __future__ import annotations

import json
import re
import ssl
import urllib.error
import urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
ASSETS_SRC = ROOT / "ruhil-care" / "src" / "assets"
OUT = ROOT / "assets" / "images"
BASE = "https://id-preview-c1071383--1996f96e-9aea-4128-9936-eb5d983436de.lovable.app"

# Static clone filename -> source filename on CDN (when names differ)
ALIASES = {
    "why-choose-child-hd.jpg": "why-choose-child.jpg",
}

# Extra images referenced in index.html but only resolved via Vite imports (discovered from preview JS)
EXTRA_BY_FILENAME: dict[str, str] = {}


def fetch(url: str) -> bytes | None:
    req = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0"})
    ctx = ssl.create_default_context()
    try:
        with urllib.request.urlopen(req, context=ctx, timeout=60) as resp:
            return resp.read()
    except urllib.error.HTTPError as e:
        print(f"  FAIL {e.code} {url}")
        return None
    except Exception as e:
        print(f"  ERR {e} {url}")
        return None


def save(path: Path, data: bytes) -> None:
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_bytes(data)
    print(f"  OK {path.relative_to(ROOT)} ({len(data)} bytes)")


def load_asset_json_manifest() -> dict[str, str]:
    """Map original_filename -> full CDN path (/__l5e/assets-v1/...)."""
    manifest: dict[str, str] = {}
    for meta_path in ASSETS_SRC.rglob("*.asset.json"):
        meta = json.loads(meta_path.read_text(encoding="utf-8"))
        manifest[meta["original_filename"]] = meta["url"]
    return manifest


def scrape_preview_assets() -> dict[str, str]:
    """Scrape all asset URLs from preview homepage + JS chunks."""
    html = fetch(BASE + "/")
    if not html:
        return {}
    text = html.decode("utf-8", "replace")
    found: dict[str, str] = {}
    for m in re.finditer(r"/__l5e/assets-v1/[a-f0-9-]+/[\w.\-]+", text):
        path = m.group(0)
        name = path.rsplit("/", 1)[-1]
        found[name] = path

    # Find JS module URLs and scan them too
    for js in re.findall(r'(?:src|href)="(/assets/[^"]+\.js)"', text):
        body = fetch(BASE + js)
        if not body:
            continue
        js_text = body.decode("utf-8", "replace")
        for m in re.finditer(r"/__l5e/assets-v1/[a-f0-9-]+/[\w.\-]+", js_text):
            path = m.group(0)
            name = path.rsplit("/", 1)[-1]
            found[name] = path
    return found


def needed_filenames() -> set[str]:
    index = (ROOT / "index.html").read_text(encoding="utf-8")
    names = set(re.findall(r"assets/images/(?:gallery/)?[\w.\-]+", index))
    return {n.split("/")[-1] for n in names}


def main() -> None:
    manifest = load_asset_json_manifest()
    scraped = scrape_preview_assets()
    manifest.update(scraped)
    print(f"Manifest: {len(manifest)} assets from JSON + preview scrape")

    needed = needed_filenames()
    print(f"Needed for index.html: {len(needed)} files")

    downloaded = 0
    missing: list[str] = []

    for name in sorted(needed):
        rel = f"gallery/{name}" if name.startswith("gallery-") else name
        dest = OUT / rel

        source_name = ALIASES.get(name, name)
        cdn_path = manifest.get(source_name) or EXTRA_BY_FILENAME.get(name)

        if not cdn_path:
            missing.append(name)
            continue

        url = BASE + cdn_path
        data = fetch(url)
        if data:
            save(dest, data)
            downloaded += 1
        else:
            missing.append(name)

    print(f"\nDownloaded: {downloaded}/{len(needed)}")
    if missing:
        print("Missing:")
        for m in missing:
            print(f"  - {m}")


if __name__ == "__main__":
    main()
