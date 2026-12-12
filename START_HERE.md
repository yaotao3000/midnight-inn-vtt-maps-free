# The Midnight Inn · Small Hours

**To start a session**, open `adventure/index.html` for the GM booklet. Share `adventure/players.html` with players for spoiler-free cards. Spanish and Japanese booklets and cards are linked from those pages. See `START_HERE_ES.md` and `START_HERE_JA.md` for the matching quick starts. Portraits and transparent tokens are in the same folder. You only need one d20.

Open `preview/index.html` in a browser, choose a map, then move the sample token with arrow keys or on-screen controls. Doors and grid lines have their own buttons. Choose the gridless PNG if your tabletop app draws the grid.

Every map is 2000 × 1400 px, 20 × 14 squares at 100 px per square. Suggested scale is 5 ft per square. Each file is top-down and uses a top-left origin. Props are transparent PNGs with centered anchors. Where provided, the atlas JSON lists `[x, y, width, height]` in pixels, excluding the extruded edges.

## Scene data

`foundry/` contains optional JSON presets authored against Foundry VTT 13's schema. Wall geometry is tested in the offline browser preview. Foundry import itself has not been tested. For a PNG-only workflow, create a scene and select the gridless PNG as its background.

1. Upload the desired gridless PNG to Foundry user data. The presets expect files under `small-hours/midnight-inn/`. If you use a different location, select the actual PNG in Background Image after importing.
2. Create a blank scene, then use **Import Data** from its right-click menu. This replaces the blank scene. Choose the JSON with the matching map name.
3. Confirm 100 px grid size, 5 ft distance and zero padding. Drop a token and test a wall and a door. Furniture is decorative. If needed, set up your own collision for furniture, add lights and enable token vision.
4. To use a second preset, repeat with another blank scene.

[Foundry scene import guide](https://foundryvtt.com/article/scenes/)

## Files and rights

The maps work independently of any role-playing rules. Use `manifest.json` to find the PNG for each scene and the atlas entry for each prop. Each map's grid and gridless image show the same layout. Read `LICENSE` for commercial use terms.

AI assistance was used for the vector illustration code, preview code and written material. The map images are raster exports of the vector illustrations. The character portraits were generated with OpenAI ImageGen.

[Small Hours collection](https://small-hours-assets.vercel.app/midnight-inn) · [The Midnight Inn on itch.io](https://yaotao3000.itch.io/midnight-inn)

Open README.md for the v2.0 inventory, audio, handouts and VTT setup.
