# Booth Viewer · DTECH 2027 · 30' x 30' island

Interactive 3D model of the Octopus Energy + Uplight island booth, built with the Labs kit
(Labs tokens, MarkOT, light and dark, no libraries, raw WebGL2). Live at `/booth-viewer/`.

## Password protection
`index.html` here is only a lock screen plus the viewer **encrypted** (AES-256-GCM, key from PBKDF2-SHA256,
600,000 rounds). This repo is public, so the viewer's source and the password are deliberately NOT committed.
The browser decrypts the page after the right password is typed. Anyone with the password can use it;
nobody can read the viewer from the repo.

### Change the password or update the viewer
The readable source (`source.html`) is kept out of this repo. Ask the booth-viewer owner for it, or have Claude rebuild it from a fresh description.
```
BOOTH_PASSWORD='a new password, 12+ characters' node build-protected.mjs source.html > index.html
```
Commit the new `index.html`. Never commit `source.html` or the password. A new password only protects new
visits: anyone who already has the old `index.html` cached can still open it with the old password.

## Using the viewer
- Click a graphic (3D view or list). Drop an image on a wall, on a list row, or on the drop zone. Ctrl/Cmd+V pastes.
- Fit (cover, contain, stretch), zoom, position and background colour update live.
- "Download template PNG" gives an exact-ratio guide (1 ft grid, 6 in safe area, TOP marker) to design on. The floor template also marks where the hanging ring sits.
- **Move items**: turn it on in the 3D view and drag any piece (meeting room, bar, kiosk wall, arcade, tower, each high-top table) across the floor. Q and E turn it, arrow keys nudge (Shift for bigger steps). The inspector has X, Z and turn sliders and "Reset item". "Reset whole layout" is in the list.
- **Trim lights** toggles the ceiling truss, light bars and the glow on the floor.
- Views: Front and Back (corner views, entrance corner is south-east), Top, Meeting room (flies inside, follows the room if you move it).
- Images, positions and settings autosave in this browser. "Save project" and "Open project" move everything between computers.
- Keys: [ and ] step through graphics, F flies to it, Esc deselects.

## The layout is a planning model
Sizes and starting positions are read from screenshots of the client's 3D model, not a builder's drawing. Confirm final sizes,
bleed and safe margins with the booth builder and printer before sending files to print.
