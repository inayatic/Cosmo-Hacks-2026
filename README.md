# Almaty: Steps Through History

A 3D walking adventure for students and anyone curious about their city. Hackathon theme: Tech for Student & Community Life.

## The problem

Young people often know little about the history of their own city. Textbooks feel dry, and a walk through town rarely teaches anything.

## The solution

A browser 3D game set in a simplified Almaty. You walk between real landmarks and meet figures from Kazakhstan's history. Each one tells the story of their place and gives you a task. Complete it, and they tell you where to go next.

| Place | Character | Task |
|---|---|---|
| Arbat (Zhibek Zholy) | Abai Kunanbaiuly | Find three lost pages of his writing |
| Panfilov Park, Ascension Cathedral | Bauyrzhan Momyshuly | Answer three history questions |
| Republic Square, Independence Monument | Abylai Khan | Collect the pieces of the Golden Man |
| Kok-Tobe hill | Shokan Valikhanov | Bring back his map and compass |
| Medeu ice rink | Aruzhan, a skater (fictional) | The finale |

## How to run

Open `index.html` in a browser. No install and no server are needed, and it works offline: Three.js is bundled as `three.min.js`.

## Controls

- WASD or arrow keys: walk, Shift: run
- Drag the mouse: turn the camera
- E: talk, Space or Enter: continue a dialogue, 1–3: answer a quiz question
- M: mute or unmute the voices
- The golden arrow and light beam point to your next goal

Progress is saved in the browser automatically.

## Editing the story

All characters, dialogue, tasks and item positions are in the `NPC` and `STAGES` lists at the top of `game.js`.

## Voices

Every scripted line is voiced with ElevenLabs text-to-speech and stored in `audio/`, so the game works offline. After changing any line in `game.js`, regenerate the missing files:

```bash
ELEVENLABS_API_KEY=your-key node tools/voice.js
```

## Notes

- The city layout is simplified and not to scale.
- Dialogue is written for this game, based on historical facts; please double-check facts before presenting.
- Built with [Three.js](https://threejs.org) r128 (MIT licence).
