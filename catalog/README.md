# PDF catalogue

A WhatsApp-shareable PDF of the product range, separate from the website.
Item names, sizes and descriptions come from `src/lib/products.ts`, so the PDF and the site always match.

Output: `catalog/dist/Goyal-Silver-Art-Catalogue.pdf`

## Rebuilding after new photos arrive

1. Put the photo in `images/sorted/<product>/` (same folders the website uses) and add
   its filename under that product in `catalog/photos.json`. The first entry is the large
   photo on the page, the next two are thumbnails.
2. Build the PDF (about 30 s):

   ```sh
   node catalog/build-catalog.mjs
   ```

Photos are shown as taken: the client asked for no background removal, which changed how
the silver looked. Close-ups on the velvet (`-closeup-` in the filename) are turned so the
product runs left to right and cropped around it to fill the frame
(`scripts/lib/product-crop.mjs`, shared with the website); other photos are fitted whole.

Products with no photos listed appear on the items page as "Photo on request" and get
their own page automatically once photos are added. Page order follows `src/lib/products.ts`.

## One-time setup on a new machine

Google Chrome must be installed; set `CHROME_PATH` if it is not in the default location.

## Files

- `photos.json`: which photos go in the catalogue, in page order per product
- `build-catalog.mjs`: frames the photos on the blush backdrop, writes the HTML, prints it to PDF with headless Chrome
- `catalog.css.mjs`, `ornaments.mjs`: page styling, Ganesh ji, jharokha arch and border artwork

`build/` and `dist/` are git-ignored and can always be regenerated.
