# Assets for the profile README

## What is where

- `README.md`: the profile README GitHub shows on github.com/thedivingshellyfish
- `assets/readme/`: the graphics the README uses (header, project cards, toolbox,
  footer, social badges). Every themed graphic exists as `-light.svg` and `-dark.svg`.
  The README picks the right one with `<picture>` + `prefers-color-scheme`.
- `assets/*.svg`: the older single icons (still usable, e.g. elsewhere)
- `tools/build-assets.mjs`: generates everything in `assets/readme/`. No dependencies.
- `preview/`: a local preview that looks like the GitHub profile page (not needed on GitHub)

## Change a text or colour

Edit `tools/build-assets.mjs` (texts are near each card, colours at the top), then:

    node tools/build-assets.mjs

## Look at it locally before pushing

    cd preview
    npm install
    node render.mjs        # writes preview/index.html
    npm run serve          # or just open preview/index.html in a browser

The toolbar in the preview switches Light / Dark / Auto and Desktop / Mobile.

## Notes

- GitHub allows animations inside SVG images. The graphics respect
  `prefers-reduced-motion`, so the jellyfish stops moving for people who turned off motion.
- Each graphic has an `alt` text with the full content, for screen readers.
- No external badge or stats services: everything is served from this repo, nothing is tracked.
