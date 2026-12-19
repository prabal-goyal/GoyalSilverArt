"""Step 2 of the catalogue build: cut selected photos out of their background.

Reads catalog/photos.json (format: see catalog/photo-selection.mjs). For every
entry shown as a cutout (a plain filename, not {"style": "photo"}), loads the
prepared photo from catalog/build/photos/<product_id>/<name>.jpg (written by
catalog/prepare-photos.mjs) and writes a transparent PNG to
catalog/build/cutouts/<product_id>/<name>.png.

Existing cutouts are skipped because the model is slow on CPU (~1 min/photo).
Delete a cutout (or the whole folder) to regenerate it.

Usage (from the repo root):
    catalog/.venv/Scripts/python catalog/remove-bg.py
"""

import json
from pathlib import Path

from PIL import Image, ImageOps
from rembg import new_session, remove

# BiRefNet keeps fine chain links that lighter models erase.
MODEL = "birefnet-general"
# Keeps memory and runtime bounded; prepared photos are already at most 2400px.
MAX_DIMENSION = 2400

REPO_ROOT = Path(__file__).resolve().parent.parent
PREPARED_DIR = REPO_ROOT / "catalog" / "build" / "photos"
CUTOUT_DIR = REPO_ROOT / "catalog" / "build" / "cutouts"
SELECTION_FILE = REPO_ROOT / "catalog" / "photos.json"


def main() -> None:
    selection: dict[str, list[str | dict[str, str]]] = json.loads(
        SELECTION_FILE.read_text(encoding="utf-8")
    )
    session = None

    for product_id, entries in selection.items():
        # Entries marked {"style": "photo"} are shown as-is, not cut out.
        filenames = [entry for entry in entries if isinstance(entry, str)]
        for filename in filenames:
            stem = Path(filename).stem
            source = PREPARED_DIR / product_id / f"{stem}.jpg"
            target = CUTOUT_DIR / product_id / f"{stem}.png"
            if not source.is_file():
                raise FileNotFoundError(
                    f"Missing prepared photo {source}: run node catalog/prepare-photos.mjs first"
                )
            if target.exists():
                print(f"skip  {product_id}/{stem}.png (already cut out)")
                continue

            # Load the model lazily so a fully cached run starts instantly.
            if session is None:
                session = new_session(MODEL)

            photo = ImageOps.exif_transpose(Image.open(source)).convert("RGB")
            photo.thumbnail((MAX_DIMENSION, MAX_DIMENSION))
            cutout = remove(photo, session=session)

            target.parent.mkdir(parents=True, exist_ok=True)
            cutout.save(target)
            print(f"done  {product_id}/{stem}.png")


if __name__ == "__main__":
    main()
