# Design notes

## What comes from the game

Based on the official screenshots and trailers on the [Steam page](https://store.steampowered.com/app/1353230/Bomb_Rush_Cyberfunk/).

| In the game                                                 | On the page                                                               |
| ----------------------------------------------------------- | ------------------------------------------------------------------------- |
| Gameplay HUD: REP counter, phone in the corner, trick combo | `hero`, `phone`, `combo`. REP is the star count across my own repos.      |
| The monorail, and graffiti on its cars                      | `work`: one car per project, readable text on the platform                |
| Dot combos: connect dots in a circle to pick a piece        | `stack`: connect technologies, and a project's graffiti gets sprayed on   |
| An empty graffiti spot: orange swirls with gaps             | The circle in `stack`: `empty` in `LiquidCanvas`, `theme/spot.ts`         |
| Painting: targets of two cells, and see-through bands       | `stack/Cell.tsx`, `Trail.tsx`: yellow inside means it leads to a graffiti |
| Grinding on rails, with a star-shaped spark                 | `jobs/rail.ts`                                                            |
| Graffiti pieces: a flat coat first, then the picture        | `jobs/sprays`: one piece per company                                      |
| Character intros on a checkerboard floor under a liquid sky | `about`                                                                   |
| Flip phone                                                  | `phone` and `contact`. The minimap became a flight from Kazan to Tbilisi. |
| Outfit menu: marble, yellow lists, a hollow selected item   | `outfits`, and the name of the stop in `work/LineMap.tsx`                 |
| Hovered links repeat their last letter: Sourceeee           | `components/Actions.tsx`                                                  |

The typefaces are open-licence (SIL OFL) lookalikes: Archivo Expanded, Zen Dots and Share Tech. Longer text uses plain Archivo.

## The splash

An epilepsy warning comes before everything else, in `features/splash`. It is plain on purpose, and not from the game.

- It is a `<dialog>` at the very start of the body, with its own few styles in the head and an inline icon. `scripts/prerender.ts` puts the stylesheet of the page behind it, so the warning is up while the rest is still on its way.
- Its fonts are the ones of the page, cut down to the letters in `content/warning.ts` and put into the head. That is 4 kB instead of 70, and happens on every build. The dev server uses the whole ones.
- A script inside the dialog opens it as a modal. That covers the page, and keeps the keyboard, the pointer and screen readers out of it. Without scripts nothing on the page moves, so then it stays closed.
- It leaves by itself after `READING` in `showing.ts`, counted from when somebody can see it. Escape cuts it short.
- `client-setup.ts` waits for that before it hydrates, so nothing moves while the warning is up. The scripts load meanwhile. The words fade first, the page starts behind the black, and then the black fades.
- `data-warned` on the `<html>` says that it's over. It is in the session storage too, so the warning comes once per visit.
- With reduced motion the liquid stands still anyway, so there is no warning.

## The train

It is the monorail from the game, redrawn by hand from the side: orange roof, white wall with two thin stripes and a wide one, octagonal windows, a slanted cab at both ends, rubber bellows between the cars, and skirts on orange struts that hang over the beam. None of the game's own files are used.

- `features/work/shell` is the car itself. `coat.ts` has the white wall with a hole in it, and the liquid shows through the hole. That way the canvas needs no mask.
- `assets/train` has the parts: doors, windows, hatch, grille, skirt. The livery is in `theme/train.ts` and is the same in every outfit, only the paint changes.
- Sizes are in units, a thousandth of a car (`--unit` in `work.styles.ts`), so a car keeps its proportions at any width. Phones get a shorter and taller car without doors.
- Cars with a short name have a grille and a hatch instead of doors, because the name takes their place. The cabs have no doors in the game either.

## The dots

- A press picks a dot right away, so a line can start on it. A dot that is on is only dropped by a whole click, so a line can go on from it too, and a shaky hand can't pick it up again. All of that is in `stack/stroke.ts`.
- On phones there is no circle to put them around, so they are slabs like the outfits have: empty, filled with paint once picked, and pale when they lead nowhere.

## The slides

The page goes slide by slide: one per section, and one per job. They are scroll-snap, so the browser does the scrolling, and links, keys, touch and trackpads need no script.

- A slide is the `slide` style from `components/shared.styles.ts` plus a `data-slide` attribute.
- Chrome takes one notch of a mouse wheel for a slip and snaps back, so `stage/slides.ts` turns the slide itself. `stage/wheel.ts` decides what counts as a turn, and keeps the momentum of a trackpad from skipping slides.
- Every slide has to fit a window of 1366 by 650. `_short` is for low windows, and `slideTop` and `slideEnd` grow with the height. A slide that doesn't fit gets longer and scrolls inside.
- Up to 1024 px wide the page scrolls freely and only snaps when it is close. With reduced motion it doesn't snap at all.

## Where the content comes from

Everything a visitor reads is in `src/content`.

| Content                                          | Source                                             |
| ------------------------------------------------ | -------------------------------------------------- |
| Role, years, jobs, skills, languages, portrait   | CV at [cv.domin.zip](https://cv.domin.zip)         |
| Projects, years, stars (123 on 24 December 2026) | [github.com/dominnya](https://github.com/dominnya) |
| Screenshots                                      | The live sites on 24 December 2026                 |

`REP` in `profile.ts` is typed in by hand, so it needs an update now and then. `DOTS` in `repositories.ts` is the list of technologies with a dot in the circle.

## Recipes

- **Add an outfit**: add a block to `src/theme/outfits.ts` and a swatch to `Outfits.tsx`. Link to it with `?outfit=name`.
- **Add a car**: add an entry to `src/content/cars.ts`, one to `repositories.ts`, draw its graffiti, and change the count in the lead of `Work.tsx`. `em` is the width of the lettering in ems, for the whole name and for its wider part.
- **Repaint the train**: change `src/theme/train.ts`, and the same colours in `src/assets/train/*.svg`.
- **Tune the liquid**: `src/liquid/constants.ts` for speed and squeeze. The feel of the pointer is in `shaders/flow.glsl` and `stepFlow`.
- **Add or redraw the graffiti of a project**: everyone has two. Each starts from what the project is or what its name means (korob is a box, cvet is colour and flower), says it with flat shapes, and leaves faces, shine and details out. Most are one of a kind and drawn in `motifs.py`, the constructions for any word are in `abstract.py`. Colours, letters and who gets what are in `projects.py`. All of it is in `tools/sprays`. Run `python square.py name` there, and it writes the squares to `src/assets/pieces`.
- **Change the favicon**: it is a spray can, drawn in `tools/sprays/icons.py` next to seven others. Run `python icons.py` there for a sheet of them, and `python icons.py name` to choose one. Then `bun run favicon` has [RealFaviconGenerator](https://realfavicongenerator.net/) turn `tools/favicon/icon.svg` into the icons in `public`. The colours and names for home screens are in `tools/favicon/settings.json`. The tags are in `Document.tsx`, and only change when the settings add or drop a kind of icon.
- **Redraw a company's spray**: change `tools/sprays/styles.py`, then run it and `live.py`. They write the pictures and the outlines the live pieces need.

## Rules that keep it fast

- Never copy a WebGL canvas into another one every frame: in Firefox that goes through the CPU. The pool moves a few canvases between windows instead.
- Compute smooth things on a coarse grid, and only the hard edges per pixel.
- Stop drawing when nothing is on screen, and don't draw faster than the eye needs.
- To animate the train's arrival, move the whole train, never the cars: scroll-snap follows a moving car and shakes the train.
- The page is painted before it hydrates (`src/client-setup.ts`), and its styles are inlined.
- Test with graphics acceleration off (`chrome --disable-gpu`) and in Firefox.
