# Almaty: Steps Through History

A 3D walking adventure for students and anyone curious about their city. Hackathon theme: Tech for Student & Community Life.

## The problem

Young people often know little about the history of their own city. Textbooks feel dry, and a walk through town rarely teaches anything.

## The solution

A story-driven 3D browser game on the real streets of Almaty. A grey mist called Oblivion is making the city forget its past. The player meets figures from Kazakhstan's history at real landmarks; each tells the story of their place, gives a task and sends the player on. With every chapter the mist gets thinner.

| Chapter | Place | Character | What you do |
|---|---|---|---|
| I. The Poet's Words | Arbat (Zhibek Zholy) | Abai Kunanbaiuly | Find his lost pages, win an aitys (poetry duel) against the Shadow Akyn, then beat his Ink Shadow with the sabre |
| II. The Soldier's Oath | Panfilov Park, Ascension Cathedral | Bauyrzhan Momyshuly | Answer three history questions, run his orders to three posts against the clock, then face the Shadow of Fear |
| III. The Khan's Sabre | Republic Square, Independence Monument | Abylai Khan | Collect the Golden Man, then fight shadow riders and their champion on horseback |
| IV. The Explorer's Road | Kok-Tobe hill (cable car) | Shokan Valikhanov | Defend the cable car from shadows on the way up, bring back his map and compass, sneak past the sentries, then beat their captain |
| V. The Ice of Medeu | Medeu ice rink (bus 12) | Aruzhan, a skater (fictional) | Skate through the gates, then outrun a mudflow down the gorge (the real 1973 mudflow was stopped by the Medeu dam) |
| VI. The Last Aitys | Republic Square | Abylai Khan | Break the Shadow Akyn's shield with three answers, beat his shadow army on horseback, then defeat the giant himself |

Between chapters, memory thieves appear in the city: nearby passers-by turn grey until you catch the thief.

## How to run

Open `index.html` in a browser. No install and no server are needed, and it works offline: Three.js is bundled as `three.min.js`.

## Controls

- The game is played in first person
- W / S or ↑ / ↓: walk, A / D: step sideways, Shift: run
- Mouse: look around (click the game to grab the mouse, Esc to free it; dragging also works), ← / →: turn
- E: talk, Space or Enter: continue a dialogue, 1–3: answer a quiz question
- E at a station or bus stop: ride the cable car or bus 12 (Space skips the ride)
- Left click (or Space): swing the sabre in fights; left / right click (or A / D) strike left and right when shadows attack the cable car
- M: sound on or off (voices, dombra music and effects)
- The golden arrow and light beam point to your next goal

Progress is saved in the browser automatically.

## Editing the story

All characters, dialogue, tasks, mini-games and item positions are in the Story part at the top of `game.js` (`NPC`, `PROLOGUE`, `STAGES`, `AITYS`).

## Voices

Every scripted line is voiced with ElevenLabs text-to-speech and stored in `audio/`, so the game works offline. After changing any line in `game.js`, regenerate the missing files:

```bash
ELEVENLABS_API_KEY=your-key node tools/voice.js
```

## Notes

- Streets, buildings and parks come from OpenStreetMap (© OpenStreetMap contributors, ODbL), converted by `tools/osm.py` into `map-data.js`. Kok-Tobe and Medeu are simplified.
- The music and sound effects are synthesised in the browser (a plucked-string dombra tune), so there are no music files.
- Dialogue is written for this game, based on historical facts; please double-check facts before presenting.
- Built with [Three.js](https://threejs.org) r128 (MIT licence).
- Sky (HDRI) and ground, road, paving, plaster and snow textures: [Poly Haven](https://polyhaven.com) (CC0). Horse model: from the three.js examples (made for the ro.me project by Mirada).
- Textures and models live in `tex/` and are packed into `assets.js` as data URIs, so the game still runs from a double-clicked `index.html`: `python3 tools/pack.py > assets.js`.
