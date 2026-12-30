# V2.7 — Kick-out meter
Human defenders can escape pins by timing the slower ball inside the green zone before 3.8 seconds. Lower HP narrows the zone and increases speed. NPC defenders retain automatic kick-out odds. Escaping at zero HP restores 1 HP. All V2.5 modes remain.

# Road to Glory V2.1

Based directly on V1.8. Individual records and six transferable championships are saved on this device. Select a superstar and challenge a champion. Upload all extracted files to the existing GitHub Pages repository. Feedback uses the current version in the email subject.

# Road to Glory v1.6
No dependencies or build step. Original pixel graphics drawn on canvas. Career, local pass-and-play and sequential five-opponent Rumble. Online multiplayer and simultaneous multi-wrestler combat are not implemented. Saves are local to each browser/device.

## Publish on GitHub Pages
1. Sign in at https://github.com and create a public repository named road-to-glory (free Pages hosting). Do not add private information.
2. Extract the ZIP. In the repository choose Add file > Upload files. Upload the contents of this folder, not the enclosing folder. Commit to main.
3. Open Settings > Pages. Under Build and deployment choose Deploy from a branch, main, / (root), Save.
4. Wait for deployment and open the URL shown in Pages, normally https://YOUR-USERNAME.github.io/road-to-glory/.
5. On iPhone open the URL in Safari, Share > Add to Home Screen, enable Open as Web App if shown, Add. On Android Chrome use its menu > Install app or Add to Home screen. Share the URL with friends.
6. Open once online, then test airplane mode. Test every mode and verify progress survives closing and reopening.

## Edit and release
index.html: layout; style.css: appearance; roster.js: moves and opponents; engine.js: combat rules; game.js: screens, graphics, career and saves; manifest.json: installation; sw.js: offline cache. Icons are PNG files. Use a development branch for experiments. To publish an update, change the cache version in sw.js and header version in index.html, update the cache file list if needed, then commit to main. Reopen the app online to receive updates; a further reload may be necessary. Keep the same URL and storage key to preserve progress. Use GitHub commit history to revert changes, then bump cache version again. Browser storage may be cleared by the user or OS; no cloud backup yet.

## Local testing
Run python3 -m http.server 8000 in this directory, open http://localhost:8000. Do not open index.html as a file: modules and service workers require a web origin. Actual phone installation requires HTTPS hosting.

## Roadmap
1. Test mobile installation and balance moves. 2. Add custom moves, more sprites and save export. 3. Add simultaneous rumble and match types. 4. Add authoritative online match server, private room codes and reconnect handling. 5. Consider Capacitor for app stores. Use original or licensed graphics and music.

## Version 1.2
12 selectable wrestlers, animated moves, kick button and named finishers. Local multiplayer and sequential Rumble retained. Upload all files to replace v1.6.

## Version 1.6
All 12 wrestlers, three modes, visual roster, turn-based signature finishers, difficulty and health zones. Successful damage leaving opponent at 30–69 HP restores 1 HP; below 30 restores 8 HP. Suggestions replace custom creation; they are saved locally and can be copied to share, not automatically transmitted. Upload all files to update your existing GitHub Pages site. This standalone adaptation has not been tested on a phone.

## V1.7
Switch between men and women on the menu. Each division has 12 wrestlers and separate saved career progress. All modes use the selected division. Suggestions remain local.

## V1.8
Feedback opens the configured email application with the recipient sledburg@gmail.com, subject Road to Glory Feedback plus the displayed game version, and a prefilled body. Players must send the email themselves. A configured email handler is required. The address is visible to players. Gameplay and career storage are unchanged.

## V2.1 real-time controls
Drag the joystick while pressing attacks. Hold Block to reduce damage. Finishers charge in 12–21 seconds. Pin attempts briefly pause movement. Two-player mode uses two sets of controls on one device. The Mountain is taller (7 ft 6 in) with a longer beard. Records and titles remain local to each browser. This package adapts the existing downloadable V1.9 graphics, rather than copying the in-chat renderer exactly.


## V2.4
28 wrestlers (16 men, 12 women). Adds The Outlaw, Dark Titan, Yokozan and The Gladiator. Original Unmovable synthesized match music with mute and volume. Replace all repository files with this package.

## V2.5 Special Matches
Choose Tag Team, select a different teammate, then press Tag Team again. Return to your corner to tag; resting partners heal. First pin wins. The Special Boat uses knockback and a Push button; first overboard loses. Both modes retain music and division restrictions.

V2.7: During a human pin, tap anywhere on the game page to attempt a kick-out. The existing button also works. Ball speed and target sizes are unchanged.

## V2.9
Adds The Tribal King, with long black hair, beard, tribal tattoos, red necklace and Royal Spear (62 damage, 15-second charge). All prior modes remain.

## V3.0 — Battle of the Giants
Adds four selectable giants with distinct pixel-art gear, hair and body shapes, finishers and stats. Existing modes and records retained.

## V3.1 Unlockable Legends
Steel Venom (10), The Warlord (20), The Almighty (40). Each completed bout counts once, including losses and tag matches. Exiting early does not count. Counter starts at zero on upgrade because old records cannot reliably distinguish tag matches. Progress is local to this browser.

## V3.2 Ultimate Wrestling Edition (experimental)
Adds cage escape, extreme rules attacks (chair, table, ladder), backstage arena, submission timing escape, entrance presentation, stamina, running attacks, grapples, reversals, signature and corner attacks. Multi-wrestler Rumble is a simplified prototype: additional NPCs enter every 20 seconds and can be thrown out nearby; the main rival is replaced on elimination. Five eliminations win. Entrances use the existing shared original soundtrack, not individual themes. Weapons are dedicated attack buttons rather than inventory pickups. All previous modes and local save keys are retained. Browser and mobile gameplay testing is still required.

## V3.3 Legendary Powers
Unlockable wrestlers gain passive regeneration, attack bonuses, damage resistance and faster charge as described in the game update. Almighty starts at 150 HP and automatically escapes the first pin per bout. Finisher base damage is unchanged.

## V3.4
Five combat buttons. Walk over weapons in cage and extreme modes; Punch swings held weapons (three uses). Pin becomes Climb or Push in escape/elimination modes. Submit tags near your corner in tag mode. Existing save keys retained. Mobile testing pending.
