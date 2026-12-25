# Design notes

## What comes from the game

Based on the official screenshots and trailers on the [Steam page](https://store.steampowered.com/app/1353230/Bomb_Rush_Cyberfunk/).

| In the game                                                 | On the page                                                               |
| ----------------------------------------------------------- | ------------------------------------------------------------------------- |
| Gameplay HUD: REP counter, phone in the corner, trick combo | `hero`, `phone`, `combo`. REP is the star count across my own repos.      |
| Trains and whole-car graffiti                               | `work`: one car per project, readable text on the platform                |
| Dot combos: connect dots in a circle to pick a piece        | `stack`: connect technologies, find the projects built with them          |
| Grinding on rails, with a star-shaped spark                 | `jobs/rail.ts`                                                            |
| Graffiti pieces: a flat coat first, then the picture        | `jobs/sprays`: one piece per company                                      |
| Character intros on a checkerboard floor under a liquid sky | `about`                                                                   |
| Flip phone                                                  | `phone` and `contact`. The minimap became a flight from Kazan to Tbilisi. |
| Outfit menu: marble, yellow lists, a hollow selected item   | `outfits`, and the list of stops in `work`                                |
| Hovered links repeat their last letter: Shakespeareeee      | `stop` in `work/work.styles.ts`                                           |

The typefaces are open-licence (SIL OFL) lookalikes: Archivo Expanded, Zen Dots and Share Tech. Longer text uses plain Archivo.

## Where the content comes from

Everything a visitor reads is in `src/content`.

| Content                                          | Source                                             |
| ------------------------------------------------ | -------------------------------------------------- |
| Role, years, jobs, skills, languages, portrait   | CV at [cv.domin.zip](https://cv.domin.zip)         |
| Projects, years, stars (123 on 24 December 2026) | [github.com/dominnya](https://github.com/dominnya) |
| Screenshots                                      | The live sites on 24 December 2026                 |

`REP` in `profile.ts` is typed in by hand, so it needs an update now and then. A technology gets a dot in the circle once three or more repositories in `repositories.ts` use it.

## Recipes

- **Add an outfit**: add a block to `src/theme/outfits.ts` and a swatch to `Outfits.tsx`. Link to it with `?outfit=name`.
- **Add a car**: add an entry to `src/content/cars.ts`, one to `repositories.ts`, and change the count in the lead of `Work.tsx`. `em` is the width of the lettering in ems, for the whole name and for its wider part.
- **Tune the liquid**: `src/liquid/constants.ts` for speed, squeeze and melting. The feel of the pointer is in `shaders/flow.glsl` and `stepFlow`.
- **Redraw a spray**: change `tools/sprays/styles.py`, then run it and `live.py`. They write the pictures and the outlines the live pieces need.

## Rules that keep it fast

- Never copy a WebGL canvas into another one every frame: in Firefox that goes through the CPU. The pool moves a few canvases between windows instead.
- Compute smooth things on a coarse grid, and only the hard edges per pixel.
- Stop drawing when nothing is on screen, and don't draw faster than the eye needs.
- To animate the train's arrival, move the track, never the cars: scroll-snap follows a moving car and shakes the train.
- The page is painted before it hydrates (`src/client-setup.ts`), and its styles are inlined.
- Test with graphics acceleration off (`chrome --disable-gpu`) and in Firefox.
