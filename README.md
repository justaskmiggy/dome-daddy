# Dome Daddy

A single-page site for Dome Daddy: geodesic dome glamping in the Virginia woods, part of The Green House family.

## Run locally

```bash
python3 -m http.server 47231
```

Open [http://127.0.0.1:47231](http://127.0.0.1:47231).

## Assets

Photographs and logos live in `assets/` under these names:

- `hero.jpg` — 16:9 desktop hero
- `hero-mobile.jpg` — 9:16 mobile hero
- `deck-golden.jpg` — tan dome, golden hour
- `interior.jpg` — inside the dome
- `night.jpg` — green dome at dusk
- `logo.svg` / `logo.png` — full-color lockup
- `logo-white.svg` / `logo-white.png` — white lockup for photos
- `icon.svg` / `icon.png` / `icon-white.svg` — dome icon

These are the official photographs and the official lockup. The page does not redraw or recolor them.

The amenity list in `index.html` is a generic placeholder and is marked for confirmation with the owner before it is treated as fact.

To add the teaser film, place an mp4 at `assets/teaser.mp4` and uncomment the video block in `index.html`.

Inquiries open a prefilled email to justaskmiggy@gmail.com. There is no booking backend.
