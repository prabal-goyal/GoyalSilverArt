# PDF catalogue

A WhatsApp-shareable PDF of the product range, separate from the website.
Item names, sizes and descriptions come from `src/lib/products.ts`, so the PDF and the site always match.

Output: `catalog/dist/Goyal-Silver-Art-Catalogue.pdf`

## Rebuilding after new photos arrive

1. Put the photo in `images/sorted/<product>/` (same folders the website uses) and add
   its filename under that product in `catalog/photos.json`. The first entry is the large
   photo on the page, the next two are thumbnails.
   - A plain filename is cut out of its background and placed on the blush tile. Use this
     for close-ups (filenames containing `-closeup-` are also cropped around the product
     first). Pick photos without label cards or hands in frame: the AI keeps those.
   - `{ "file": "...", "style": "photo" }` shows the photo itself with rounded corners.
     Chains use this: their stand shots keep the bust, and a full-length chain cut out
     would be a thin line.
2. Prepare the photos (crops close-ups, a few seconds):

   ```sh
   node catalog/prepare-photos.mjs
   ```

3. Cut out the backgrounds (only new photos are processed, about 30-45 s each on CPU):

   ```sh
   catalog/.venv/Scripts/python catalog/remove-bg.py
   ```

4. Build the PDF (about 10 s):

   ```sh
   node catalog/build-catalog.mjs
   ```

Products with no photos listed appear on the items page as "Photo on request" and get
their own page automatically once photos are added.

Steps 2 and 3 skip photos they have already done. After changing the crop settings in
`scripts/lib/product-crop.mjs`, delete `catalog/build/` to redo everything.

## One-time setup on a new machine

```sh
python -m venv catalog/.venv
catalog/.venv/Scripts/python -m pip install "rembg[cpu]"
```

The first background-removal run downloads the BiRefNet model (about 1 GB).
Google Chrome must be installed; set `CHROME_PATH` if it is not in the default location.

## Files

- `photos.json`: which photos go in the catalogue, in page order per product (format in `photo-selection.mjs`)
- `prepare-photos.mjs`: upright, cropped copies of the selected photos into `build/photos/`
- `remove-bg.py`: AI background removal (rembg + BiRefNet) into `build/cutouts/`
- `build-catalog.mjs`: places cutouts and photos on the blush backdrop, writes the HTML, prints it to PDF with headless Chrome
- `catalog.css.mjs`, `ornaments.mjs`: page styling, Ganesh ji, jharokha arch and border artwork

`.venv/`, `build/` and `dist/` are git-ignored and can always be regenerated.
