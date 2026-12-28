# Cars 13: Bharat Open Roads

A third-person open-world driving and walking game built with Three.js. Explore Suryanagar Mainland and three islands. Drive across the bridge to Naral Fish Market and Naral Cruise Terminal. Sail between terminals on a live 3D cruise liner experience (Konkan Star, Monsoon Pearl, Arabian Crest) or passenger launch through Island transport in the Roadbook — featuring ship horn audio, ocean swell ambience, animated wakes, and switchable Exterior, Bridge, Sun deck, and Bow cameras. Reach Konkan Coast and Beacon Cay by cruise ship or scheduled aircraft. In Roadbook → Island transport, select a destination and buy a plane ticket at the terminal. Walk to the yellow mark beside the aircraft and press E or Board plane. Unused tickets can be refunded in the Roadbook. City traffic follows left-hand road flow and includes auto-rickshaws, Mumbai taxis, scooters, buses and cars. Leave your vehicle to walk through the streets, discover named places and landmarks, and earn exploration rewards that save with your cash. The economy uses Indian rupees and lakh/crore number grouping.

Each session starts at home on the mainland. Walk out to your personal Kestrel R, a bicycle or a motor scooter. You can also take parked vehicles and passing city traffic. Vehicles you leave stay where you parked them during the session. Find your home in Roadbook destinations.

## Controls
- In a car: W / S accelerate and brake, A / D steer, E exits when stopped.
- On foot: W / A / S / D move, hold Shift or the touch JOG button to jog, E enters the nearest vehicle. Walk close to landmarks to discover them and earn rewards.
- Drag the open world to orbit the third-person camera. Use the on-screen controls on touch devices.
- Escape opens the pause menu. The map button opens the regional map.

## Files
- `index.html` — page structure
- `style.css` — HUD and menu styling
- `game.js` — all game logic (driving, traffic, walking, free drive)
- `world-system.js` — connected regions, Indian-inspired landmarks, roads, terrain and map
- `vehicle-system.js` and `veloce-rs-model.js` — shared vehicle builder and Veloce model
- `vendor/three.min.js`, `vendor/GLTFLoader.js` and `vendor/THREE-LICENSE.txt` — local Three.js r128 runtime, glTF loader and license

## Open it in VS Code
1. Unzip this folder anywhere on your computer.
2. In VS Code: **File → Open Folder…** and select the `cars13-new` folder.
3. Double-click `index.html` in the file explorer, then open it in your
   browser to play — no build step or install needed.

Optional but handy: install the **Live Server** extension in VS Code
(Extensions panel → search "Live Server" → Install). Then right-click
`index.html` → **Open with Live Server**. The page will auto-refresh
every time you save a change, which is much faster while editing.

## Where to make changes
- Tweak car stats (top speed, acceleration, price) → the `CARS` array
  near the top of `game.js`.
- Change colors, fonts, button sizes → `style.css`.
- Add menu text or buttons → `index.html`, then wire them up in
  `game.js` (search for `getElementById`).

## Vehicle visuals
- `game.js` keeps the catalog, driving physics, garage selection, paint and
  save data. Catalog records retain the original save-compatible fields and
  also expose `id`, `name`, `category`, `price`, `bodyColor`, `paintType` and
  `performanceStats`.
- `vehicle-system.js` contains the shared wheel library and the visual model
  adapter. The existing physics still receives `userData.wheels` entries with
  `steering`, `spin`, `front` and `radius` handles.
- A catalog entry can use a local glTF asset by assigning an `asset` object with
  `url`, optional `targetSize` and `rotationY`, and explicit wheel node names
  under `wheels`. The loader caches each parsed GLB; the procedural model stays
  visible if loading fails. Do not set a URL until that model file is actually
  included in the project. The current checkout has no bundled vehicle GLBs.
- The project stays on Three.js r128. Keep local GLB paths relative to
  `index.html`; use a local web server when testing a model because browsers
  restrict file-based asset loading. The bundled runtime libraries keep the
  world and garage available without a network connection.

## Publishing back to GitHub
Once you're happy with your changes, you can replace the contents of
your `Cars-13` repo with the project files and the complete `vendor` folder
(plus this README if you'd like) and push.

## Kestrel R starter car
The Kestrel R is available from the first drive. In the garage, preview its front-hinged canopy and change the paint, finish, nose stripe and wheel color. Stop on clear ground in free drive and use E or **Exit car** to climb out. Walk to the right side of the cockpit and use E or **Enter car** to get back in.

The playable character wears a utility jacket and uses Microsoft Rocketbox Male_Adult_05, with idle, walk and run animation clips from the [Pagesmith conversion](https://huggingface.co/datasets/ENLYAS/pagesmith-assets). The game bundles the model for local and online play. [Original library](https://github.com/microsoft/Microsoft-Rocketbox) · [MIT license](characters/LICENSE.txt).
