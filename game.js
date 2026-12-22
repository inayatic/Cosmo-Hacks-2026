{
const T = THREE, $ = id => document.getElementById(id);

// ---------- Story: edit this part to change characters, tasks and places ----------
const NPC = {
  abai:    {name: 'Abai Kunanbaiuly',    voice: 'pqHfZKP75CvOlQylNhV4', at: 'arbat', dx: 0, dz: 0, look: {coat: 0x2f3a56, trim: 0xc9a227, robe: 1, pants: 0x2a2a2a, boots: 0x3a2616, hair: 0x2a2a2a, beard: 0x3a3a3a, hat: 'skullcap', extra: 'book'}, where: 'on the Arbat (Zhibek Zholy street)'},
  momysh:  {name: 'Bauyrzhan Momyshuly', voice: 'pNInz6obpgDQGcFmaJgB', at: 'cathedral', dx: 0, dz: -16, look: {coat: 0x7d7f4e, pants: 0x6b6d42, boots: 0x1a1a1a, hair: 0x1f1a17, belt: 0x4a3020, hat: 'officer', extra: 'officer'}, where: 'in Panfilov Park, by the wooden cathedral'},
  abylai:  {name: 'Abylai Khan',         voice: 'nPczCjzI2devNBz1zQrb', at: 'monument', dx: 0, dz: -14,  look: {coat: 0x8a1c2b, trim: 0xe6b422, robe: 1, pants: 0x3a2616, boots: 0x2a1a10, hair: 0x1a1a1a, beard: 0x222222, hat: 'khan', extra: 'sword'}, where: 'on Republic Square, by the Independence Monument'},
  shokan:  {name: 'Shokan Valikhanov',   voice: 'JBFqnCBsd6RMkjVDRZzb', at: 'cableTop', dx: 22, dz: 18,  look: {coat: 0x1f2a44, trim: 0xe6b422, pants: 0x1f2a44, boots: 0x111111, hair: 0x1a1410, mustache: 1, extra: 'uniform'}, where: 'on top of Kok-Tobe hill'},
  aruzhan: {name: 'Aruzhan',             voice: 'cgSgspJ2msm6clMCkdW9', at: 'medeu', dx: 0, dz: -20, look: {coat: 0xd8342c, pants: 0x2b2b44, boots: 0xffffff, hair: 0x2b1d14, hat: 'ponytail', extra: 'skater'}, where: 'at the Medeu ice rink in the mountains'}
};
// The story: Oblivion, a grey mist, makes the city forget. Each hero gives back one memory.
const PROLOGUE = ["Almaty, today. A strange grey mist is creeping down from the mountains.",
  "It is Oblivion. Wherever it passes, people forget: the names of the streets, the faces on the monuments, the stories of their grandparents.",
  "But the heroes of the past have not given up. Their memories still wait in the places they loved.",
  "Find them, help them, and bring back the memory of the city. Start on the Arbat, where the poet Abai is waiting."];
const STAGES = [
  {npc: 'abai', title: 'Chapter I · The Poet\'s Words',
   talk: ["Greetings, traveller! I am Abai Kunanbaiuly, a poet and thinker of the Kazakh steppe. I lived from 1845 to 1904.",
          "I wrote the 'Book of Words', short reflections on knowledge, hard work and honesty. I also translated Pushkin and Krylov into Kazakh.",
          "You are standing on Zhibek Zholy, which means 'Silk Road'. Locals call this walking street the Almaty Arbat.",
          "Alas, the wind has carried away three pages of my writing. Will you find them and bring them back?"],
   task: {label: "Find Abai's lost pages", items: [['page', 'arbat', 70, 10, 'a page'], ['page', 'arbat', -60, 40, 'a page'], ['page', 'arbat', 20, -80, 'a page']]},
   game: [{type: 'aitys',
          intro: ["You found my pages! But listen... the cold wind is back. Oblivion has sent the Shadow Akyn to challenge me.",
                  "An aitys is a contest of poets. Two akyns answer each other in verse, and the crowd chooses the winner.",
                  "My voice is weak today. Answer him for me, with rhyme and with wisdom!"],
          win: ["The crowd is with you! The Shadow Akyn melts into the mist."],
          lose: ["The crowd is not convinced yet. Take a breath and try again!"]},
         {type: 'duel', foe: 'ink',
          intro: ["Careful! He has left his Ink Shadow behind, a beast made of forgotten words.",
                  "Words are my weapon, but take this sabre of light. Click the left mouse button to strike, and keep moving!"],
          win: ["The Ink Shadow is gone. Even a poet must sometimes stand and fight."],
          lose: ["The ink swallowed you for a moment. Stand up and try again!"]}],
   done: ["Words are stronger than forgetting, my friend. Learning is a road that never ends.",
          "Now go east to the green park with the colourful wooden cathedral. A brave commander, Bauyrzhan Momyshuly, is waiting for you there."]},
  {npc: 'momysh', title: 'Chapter II · The Soldier\'s Oath',
   talk: ["Hello, soldier! I am Bauyrzhan Momyshuly, an officer of the Panfilov Division.",
          "This park is named after the 28 Panfilov Guardsmen. In 1941 our division was formed right here, in Alma-Ata, and sent to defend Moscow.",
          "The cathedral behind me is the Ascension Cathedral. It is built of wood and survived the great earthquake of 1911.",
          "A good soldier remembers history. Answer my three questions!"],
   quiz: [["Where was the Panfilov Division formed in 1941?", ['Alma-Ata', 'Tashkent', 'Omsk'], 0],
          ["Which city did the division defend in the autumn of 1941?", ['Leningrad', 'Moscow', 'Kyiv'], 1],
          ["What is the Ascension Cathedral built from?", ['Stone', 'Brick', 'Wood'], 2]],
   game: [{type: 'courier', afterQuiz: true,
          intro: ["Good! Now a real task. In battle, a commander's orders must reach every post in time.",
                  "Three of my soldiers are waiting at their posts around the park. Run my orders to each of them before time runs out!"],
          win: ["Orders delivered in time! Well done, soldier.",
                "In 1941 I commanded a battalion near Moscow. The writer Alexander Bek later told our story in the novel 'Volokolamsk Highway'."],
          lose: ["Too late, soldier! Catch your breath and run again."]},
         {type: 'duel', foe: 'fear',
          intro: ["Wait! Something is coming out of the trees. It is the Shadow of Fear.",
                  "Every soldier meets it before a battle. I always said: courage is not having no fear, it is stepping forward anyway. Fight it!"],
          win: ["You stepped forward, and fear stepped back. That is a real soldier!"],
          lose: ["Fear won this time. Breathe, stand up, and face it again!"]}],
   done: ["Excellent! You remember well.",
          "Now head south-west to Republic Square, where the tall Independence Monument stands. Abylai Khan has a task for you."]},
  {npc: 'abylai', title: 'Chapter III · The Khan\'s Sabre',
   talk: ["Welcome! I am Abylai Khan. I lived from 1711 to 1781, and in 1771 I was proclaimed khan of the Kazakhs.",
          "Look up! This is the Independence Monument. It was built after Kazakhstan became independent in 1991.",
          "At its top stands the Golden Man: the gold-covered outfit of a Saka warrior, found in the Issyk burial mound near Almaty in 1969.",
          "Three golden pieces have been scattered around the city: a helmet, a belt and a breastplate. Bring them to me!"],
   task: {label: 'Collect the golden pieces', items: [['gold', 'monument', -110, -60, 'the golden helmet'], ['gold', 'monument', 120, -30, 'the golden belt'], ['gold', 'monument', 0, 140, 'the golden breastplate']]},
   game: {type: 'battle',
          intro: ["The golden treasure is complete! But look: shadows on the horizon!",
                  "In my youth, Dzungar armies raided the Kazakh lands. The legends say I defeated their champion Sharysh in single combat, and the people followed me.",
                  "Now Oblivion has raised shadow riders from those old wars. Take my horse and my sabre, and drive them away!"],
          win: ["The shadows are gone, and their champion too! You ride like a true batyr."],
          lose: ["The shadows pushed you back. Catch your breath, batyr, and ride again!"]},
   done: ["Your next stop is Kok-Tobe, the hill with the TV tower to the south-east.",
          "Take the cable car from the city up to the top. Shokan Valikhanov is waiting for you there."]},
  {npc: 'shokan', title: 'Chapter IV · The Explorer\'s Road',
   talk: ["Ah, a fellow traveller! I am Shokan Valikhanov, a scholar and explorer. I lived from 1835 to 1865.",
          "The city below was founded in 1854 as the fort of Verny. In 1858 I set off from here on a secret journey to Kashgar, dressed as a merchant.",
          "But I have lost my map and my compass! One is somewhere on the western avenue, the other on the eastern one. Please bring them back."],
   task: {label: 'Find the map and the compass', items: [['map', 'monument', -260, 0, 'the map'], ['compass', 'monument', 300, -40, 'the compass']]},
   game: [{type: 'stealth',
          intro: ["My map and my compass! Thank you. Now let me tell you how I really reached Kashgar.",
                  "I travelled with a trade caravan, disguised as a merchant named Alimbai. There were guards everywhere, and one mistake could cost my life.",
                  "Now Oblivion's sentries are guarding my travel diary over there. Sneak past them, and stay out of their red sight!"],
          win: ["You move like a true explorer! My diary is safe."],
          lose: ["They saw you! Wait for the right moment and try again."]},
         {type: 'duel', foe: 'captain',
          intro: ["Oh no, the Sentry Captain has found us! He will not let my diary go so easily.",
                  "I am a scholar, not a soldier. Please, deal with him!"],
          win: ["He is gone! You are a brave travelling companion."],
          lose: ["He was too strong this time. Try again, my friend!"]}],
   done: ["Wonderful! Now I can travel again.",
          "Your last stop is high in the mountains: the Medeu ice rink. Bus number 12 goes there from the stop south of Republic Square."]},
  {npc: 'aruzhan', title: 'Chapter V · The Ice of Medeu',
   talk: ["Welcome to Medeu! I'm Aruzhan, and I skate here every day.",
          "This rink lies about 1,700 metres above sea level, in the mountains above Almaty.",
          "But Oblivion is here too. It has frozen the gates of memory on the ice. Skate through all of them before time runs out!"],
   game: [{type: 'race',
          intro: ["Follow the golden gate, one after another. Ready? Go!"],
          win: ["Amazing skating! The ice is shining again."],
          lose: ["Too slow! The gates froze again. Let's try once more!"]},
         {type: 'mudflow',
          intro: ["Wait... do you hear that rumble? Oblivion has woken a mudflow in the gorge!",
                  "Run down the valley through the golden gates and don't let the mud catch you! Hold Shift to run, and dodge the boulders!"],
          win: ["We made it! You know, this really happened. In 1973 a huge mudflow came down from the glaciers above.",
                "The Medeu dam stopped it and saved Almaty. Engineers had built the dam with giant controlled explosions a few years before."],
          lose: ["The mud caught us! Back to the rink, and run faster this time!"]}],
   done: ["Oblivion is angry now. It is gathering all its shadows on Republic Square.",
          "Abylai Khan is calling every batyr for the last battle. Take bus 12 back to the city and go to the Independence Monument!"]},
  {npc: 'abylai', title: 'Chapter VI · The Last Aitys',
   talk: ["You came back, batyr! Look up at the sky. Oblivion itself has come to my square.",
          "The Shadow Akyn has grown into a giant. A shield of forgetting protects him, and only true memory can break it.",
          "Answer his questions, then ride against his army, and finish him with the sabre. The whole city is watching!"],
   game: {type: 'finale',
          intro: ["Here he comes. Be brave!"],
          win: ["Oblivion is broken! Look, the colours are coming back to the city."],
          lose: ["He pushed you back, but the battle is not over. Again, batyr!"]},
   done: ["The mist is lifting! You met Abai, Bauyrzhan Momyshuly, Abylai Khan, Shokan Valikhanov and Aruzhan, and now the whole city remembers.",
          "Memory lives as long as someone tells the stories. Well done, batyr!"]}
];
// The final boss asks these; every right answer cracks his shield
const FINAL_QUIZ = [["What did Abai write, full of reflections on knowledge and honesty?", ["The 'Book of Words'", 'A war diary', 'A city map'], 0],
  ["In which year did Kazakhstan become independent?", ['1971', '1991', '2001'], 1],
  ["Where did Shokan Valikhanov travel in secret, dressed as a merchant?", ['Moscow', 'Istanbul', 'Kashgar'], 2]];
// Boss taunts and side events, shown as captions
const TAUNT = {ink: 'The Ink Shadow', fear: 'The Shadow of Fear', captain: 'The Sentry Captain', akyn: 'The Shadow Akyn, grown huge', champion: 'Sharysh, the shadow champion'};
// The aitys: [the Shadow Akyn's verse, the winning answer, two weaker answers]
const AITYS = [
  ["Your city sleeps, its heroes turned to dust.\nForget their names, as all the young ones must!",
   "Not while we read the words the poets wrote:\ntheir names still ring in every student's note!",
   "You may be right, the past is gone for good.\nI'd rather sleep, as any sleeper should.",
   "No, we remember our heroes very well, and we study them at school."],
  ["What use are books? A phone knows every fact.\nWhy learn at all, when screens can think and act?",
   "A screen can store, but only minds can grow:\nAbai taught us to question what we know!",
   "You're right, my phone is smarter than my head.\nI'll let it think for me, and stay in bed.",
   "Books are important, because they teach us to think deeply about life."],
  ["The mountains, steppe and stories fade to grey.\nWho'll keep them when the elders pass away?",
   "We will! We'll tell them on each street and square:\nthe city's memory is ours to share!",
   "The elders keep them, that is not my task.\nSo don't ask me, whatever you may ask.",
   "Young people will keep the stories alive by visiting museums."]
];
const NARRATOR = 'Narrator', SHADOW_NAME = 'Shadow Akyn';
const VOICES = {narrator: 'onwK4e9ZLuTAKqWW03F9', shadow: 'N2lVS1w4EtoT3dr4eOWO'}; // ElevenLabs voices for the narrator and the Shadow Akyn
const IDLE = {past: 'Thank you again, friend! Good luck on your journey.', future: 'Not yet, traveller. Someone else is waiting for you first. Follow the golden arrow!'};
const quizLine = (i, n, q) => `Question ${i + 1} of ${n}: ${q}`;
// Voice files are named audio/<npc>-<hash of line>.mp3; tools/voice.js generates them from the lists above.
const hash = s => { let h = 5381; for (const c of s) h = (Math.imul(h, 33) ^ c.charCodeAt(0)) >>> 0; return h.toString(36); };

// ---------- Scene ----------
let seed = 7;
const rnd = () => { seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
// The city comes from OpenStreetMap (map-data.js, made by tools/osm.py): 1 game unit = 2 metres, north is -z.
const MB = MAP.bounds, POI = MAP.poi, TOP = POI.cableTop;
const MED = {x: (MB[0] + MB[1]) / 2, z: MB[3] + 2600}; // Medeu is far south in the mountains, reached by bus
POI.medeu = [MED.x, MED.z];
const height = (x, z) => 110 * Math.exp(-(((x - TOP[0]) ** 2) + ((z - TOP[1]) ** 2)) / 51200); // Kok-Tobe hill
const zoneOf = (x, z) => z > MB[3] + 1500 ? 'medeu' : height(x, z) > 25 ? 'koktobe' : 'city';

const canvas = $('c');
const renderer = new T.WebGLRenderer({canvas, antialias: true});
renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = T.PCFSoftShadowMap;
renderer.outputEncoding = T.sRGBEncoding;
renderer.toneMapping = T.ACESFilmicToneMapping;
// every colour in this file is written as sRGB hex; convert to the linear space the renderer works in
const setHex = T.Color.prototype.setHex;
T.Color.prototype.setHex = function (h) { return setHex.call(this, h).convertSRGBToLinear(); };
const scene = new T.Scene();
const HORIZON = new T.Color(0xc4d3e4);
scene.background = HORIZON.clone();
scene.fog = new T.Fog(0, 300, 1600); scene.fog.color.copy(HORIZON);
const camera = new T.PerspectiveCamera(55, 1, 0.3, 8000);
// textures and models come as data URIs from assets.js (CC0 textures and sky from Poly Haven)
const texLoader = new T.TextureLoader();
function tex(name, repeat = 1) {
  const t = texLoader.load(ASSETS[name]); t.encoding = T.sRGBEncoding;
  t.wrapS = t.wrapT = T.RepeatWrapping; t.repeat.set(repeat, repeat); t.anisotropy = renderer.capabilities.getMaxAnisotropy(); return t;
}
texLoader.load(ASSETS['sky.jpg'], t => {
  t.mapping = T.EquirectangularReflectionMapping; t.encoding = T.sRGBEncoding; scene.background = t;
  scene.environment = new T.PMREMGenerator(renderer).fromEquirectangular(t).texture;
});
scene.add(new T.HemisphereLight(0xdfeeff, 0x6b7f5a, 0.35));
const sun = new T.DirectionalLight(0xfff0dd, 2.4);
const SUN = new T.Vector3(0.55, 0.73, 0.4).normalize(); // where the sun is in the sky picture
sun.castShadow = true;
sun.shadow.mapSize.set(2048, 2048);
Object.assign(sun.shadow.camera, {left: -70, right: 70, top: 70, bottom: -70, near: 1, far: 400});
scene.add(sun, sun.target);
const resize = () => { renderer.setSize(innerWidth, innerHeight, false); camera.aspect = innerWidth / innerHeight; camera.updateProjectionMatrix(); };
addEventListener('resize', resize); resize();

const mats = {};
const std = o => new T.MeshStandardMaterial({roughness: 0.9, metalness: 0, ...o});
const M = c => mats[c] || (mats[c] = std({color: c}));
function mesh(geo, c, x, y, z, p = scene, shadow = true) {
  const m = new T.Mesh(geo, typeof c === 'number' ? M(c) : c); m.position.set(x, y, z);
  m.castShadow = m.receiveShadow = shadow; p.add(m); return m;
}
const box = (w, h, d, c, x, y, z, p) => mesh(new T.BoxGeometry(w, h, d), c, x, y, z, p);
const worldUV = (pos, k) => pos.filter((_, i) => i % 3 !== 1).map(v => v / k); // x,z -> u,v
function geo(pos, colors, uv) {
  const g = new T.BufferGeometry();
  g.setAttribute('position', new T.Float32BufferAttribute(pos, 3));
  if (colors) g.setAttribute('color', new T.Float32BufferAttribute(colors, 3));
  if (uv) g.setAttribute('uv', new T.Float32BufferAttribute(uv, 2));
  g.computeVertexNormals(); return g;
}
const colliders = [];
const block = (x, z, hw, hd) => colliders.push({x, z, hw, hd});

// ground: a wide plain, the city ground with the Kok-Tobe hill on it
const GRASS = tex('leafy_grass.jpg');
const grassMat = (size, c) => std({map: tex('leafy_grass.jpg', size / 10), color: c});
mesh(new T.PlaneGeometry(30000, 30000).rotateX(-Math.PI / 2), grassMat(30000, 0xb4c49a), MED.x, -0.3, MB[3], scene, false).receiveShadow = true;
const G0 = MB[0] - 300, G1 = MB[1] + 300, H0 = MB[2] - 300, H1 = MB[3] + 300;
const gg = new T.PlaneGeometry(G1 - G0, H1 - H0, 160, 160).rotateX(-Math.PI / 2), gp = gg.attributes.position;
for (let i = 0; i < gp.count; i++) gp.setY(i, height(gp.getX(i) + (G0 + G1) / 2, gp.getZ(i) + (H0 + H1) / 2));
gg.computeVertexNormals();
mesh(gg, grassMat(G1 - G0, 0xa8c888), (G0 + G1) / 2, 0, (H0 + H1) / 2).castShadow = false;

// buildings: real footprints, one merged mesh for walls (with windows) and one for roofs
// one facade cell (1.5 x 1.5 units = one floor, one window): plaster with a framed window
const wc = document.createElement('canvas'); wc.width = wc.height = 256;
const wx = wc.getContext('2d');
const winTex = new T.CanvasTexture(wc); winTex.wrapS = winTex.wrapT = T.RepeatWrapping; winTex.encoding = T.sRGBEncoding;
winTex.anisotropy = renderer.capabilities.getMaxAnisotropy();
function facade(img) {
  wx.fillStyle = '#ece6da'; wx.fillRect(0, 0, 256, 256);
  if (img) { wx.globalAlpha = 0.55; wx.drawImage(img, 0, 0, 256, 256); wx.globalAlpha = 1; }
  wx.fillStyle = 'rgba(0,0,0,.18)'; wx.fillRect(62, 46, 140, 170);        // recess shadow
  wx.fillStyle = '#e9e4da'; wx.fillRect(56, 40, 144, 168);                 // frame
  const g = wx.createLinearGradient(0, 48, 0, 200); g.addColorStop(0, '#c9dbea'); g.addColorStop(0.45, '#6f8aa0'); g.addColorStop(1, '#33475a');
  wx.fillStyle = g; wx.fillRect(64, 48, 128, 152);                          // glass with the sky in it
  wx.fillStyle = 'rgba(255,255,255,.25)'; wx.beginPath(); wx.moveTo(64, 48); wx.lineTo(120, 48); wx.lineTo(64, 120); wx.fill();
  wx.fillStyle = '#e9e4da'; wx.fillRect(125, 48, 6, 152); wx.fillRect(64, 92, 128, 6); // mullions
  wx.fillStyle = '#d8d2c4'; wx.fillRect(50, 206, 156, 9); wx.fillStyle = 'rgba(0,0,0,.25)'; wx.fillRect(50, 215, 156, 5); // sill
  winTex.needsUpdate = true;
}
facade(); { const im = new Image(); im.onload = () => facade(im); im.src = ASSETS['plastered_wall.jpg']; }
const PAL = [[0xeadbc4, 0xd8c1a0, 0xf2e7d5, 0xcfb99d, 0xe6cfbb, 0xd9cfc0], [0xbccdd9, 0xa8bccb, 0xd6dee4], [0xe3ddd2, 0xd3c8b7, 0xcac1b3, 0xe8e1d0]];
const bpoly = [], wp = [], wu = [], wcol = [], rp = [], rcol = [], col = new T.Color(), roofC = new T.Color();
MAP.b.forEach((b, i) => {
  const [h, kind, ...c] = b, n = c.length / 2;
  let cx = 0, cz = 0;
  for (let k = 0; k < n; k++) { cx += c[2 * k]; cz += c[2 * k + 1]; }
  if (height(cx / n, cz / n) > 2) return; // nothing is built on the hill slopes
  col.setHex(PAL[kind][i % PAL[kind].length]); roofC.copy(col).multiplyScalar(0.6);
  let d = 0;
  for (let k = 0; k < n; k++) {
    const ax = c[2 * k], az = c[2 * k + 1], bx = c[(2 * k + 2) % (2 * n)], bz = c[(2 * k + 3) % (2 * n)];
    const u0 = d / 1.5, u1 = (d += Math.hypot(bx - ax, bz - az)) / 1.5, v = h / 1.5;
    wp.push(ax, 0, az, bx, 0, bz, bx, h, bz, ax, 0, az, bx, h, bz, ax, h, az);
    wu.push(u0, 0, u1, 0, u1, v, u0, 0, u1, v, u0, v);
    for (let j = 0; j < 6; j++) wcol.push(col.r, col.g, col.b);
  }
  const shape = [];
  for (let k = 0; k < n; k++) shape.push(new T.Vector2(c[2 * k], c[2 * k + 1]));
  for (const tri of T.ShapeUtils.triangulateShape(shape, [])) for (const q of tri) { rp.push(shape[q].x, h, shape[q].y); rcol.push(roofC.r, roofC.g, roofC.b); }
  const xs = c.filter((_, j) => j % 2 === 0), zs = c.filter((_, j) => j % 2);
  bpoly.push({c, x0: Math.min(...xs), x1: Math.max(...xs), z0: Math.min(...zs), z1: Math.max(...zs)});
});
const walls = new T.Mesh(geo(wp, wcol, wu), std({map: winTex, vertexColors: true, side: T.DoubleSide}));
const roofs = new T.Mesh(geo(rp, rcol, worldUV(rp, 6)), std({vertexColors: true, map: tex('concrete_floor_02.jpg'), side: T.DoubleSide}));
for (const m of [walls, roofs]) { m.castShadow = m.receiveShadow = true; scene.add(m); }

// collisions: point-in-footprint test over a grid of buildings
const GRID = 25, grid = new Map();
for (const b of bpoly) for (let gx = Math.floor(b.x0 / GRID); gx <= Math.floor(b.x1 / GRID); gx++) for (let gz = Math.floor(b.z0 / GRID); gz <= Math.floor(b.z1 / GRID); gz++) {
  const k = gx + ',' + gz; if (!grid.has(k)) grid.set(k, []); grid.get(k).push(b);
}
function inside(c, x, z) {
  let r = false;
  for (let i = 0, n = c.length / 2, j = n - 1; i < n; j = i++) {
    const xi = c[2 * i], zi = c[2 * i + 1], xj = c[2 * j], zj = c[2 * j + 1];
    if ((zi > z) !== (zj > z) && x < (xj - xi) * (z - zi) / (zj - zi) + xi) r = !r;
  }
  return r;
}
const solid = (x, z) => (grid.get(Math.floor(x / GRID) + ',' + Math.floor(z / GRID)) || []).some(b => x > b.x0 && x < b.x1 && z > b.z0 && z < b.z1 && inside(b.c, x, z))
  || colliders.some(c => Math.abs(x - c.x) < c.hw && Math.abs(z - c.z) < c.hd);
const blocked = (x, z) => [[0, 0], [0.5, 0], [-0.5, 0], [0, 0.5], [0, -0.5]].some(([a, b]) => solid(x + a, z + b));

// streets
const roadPts = [], rd = [[], []];
for (const r of MAP.r) {
  const [w, kind, ...c] = r;
  for (let k = 0; k + 3 < c.length; k += 2) {
    const ax = c[k], az = c[k + 1], bx = c[k + 2], bz = c[k + 3], L = Math.hypot(bx - ax, bz - az);
    if (!L) continue;
    const nx = -(bz - az) / L * w / 2, nz = (bx - ax) / L * w / 2, steps = Math.ceil(L / 15);
    const y = (x, z) => { const h = height(x, z); return h + 0.06 + kind * 0.02 + (h > 1 ? 0.6 : 0); };
    for (let s = 0; s < steps; s++) {
      const x0 = ax + (bx - ax) * s / steps, z0 = az + (bz - az) * s / steps, x1 = ax + (bx - ax) * (s + 1) / steps, z1 = az + (bz - az) * (s + 1) / steps;
      const q = [[x0 + nx, z0 + nz], [x0 - nx, z0 - nz], [x1 - nx, z1 - nz], [x1 + nx, z1 + nz]];
      for (const i of [0, 1, 2, 0, 2, 3]) rd[kind].push(q[i][0], y(q[i][0], q[i][1]), q[i][1]);
      if (zoneOf(x0, z0) === 'city' && !blocked(x0, z0)) roadPts.push([x0, z0]);
    }
  }
}
[[0xd0d0d0, 'asphalt_02.jpg', 8], [0xffffff, 'square_pavers.jpg', 3]].forEach(([c, t, sc], k) => { const m = mesh(geo(rd[k], null, worldUV(rd[k], sc)), std({color: c, map: tex(t), side: T.DoubleSide}), 0, 0, 0); m.castShadow = false; });
const onRoad = (x, z) => roadPts.reduce((b, p) => Math.hypot(p[0] - x, p[1] - z) < Math.hypot(b[0] - x, b[1] - z) ? p : b, roadPts[0]);

// parks and trees
const pk = [], trees = [];
for (const c of MAP.p) {
  const shape = [];
  for (let k = 0; k < c.length; k += 2) shape.push(new T.Vector2(c[k], c[k + 1]));
  for (const tri of T.ShapeUtils.triangulateShape(shape, [])) for (const q of tri) pk.push(shape[q].x, height(shape[q].x, shape[q].y) + 0.04, shape[q].y);
  const xs = c.filter((_, j) => j % 2 === 0), zs = c.filter((_, j) => j % 2);
  const x0 = Math.min(...xs), x1 = Math.max(...xs), z0 = Math.min(...zs), z1 = Math.max(...zs);
  for (let i = 0, n = Math.min(400, (x1 - x0) * (z1 - z0) / 40); i < n; i++) {
    const x = x0 + rnd() * (x1 - x0), z = z0 + rnd() * (z1 - z0);
    if (inside(c, x, z) && !solid(x, z) && Math.hypot(x - POI.cathedral[0], z - POI.cathedral[1]) > 30) trees.push([x, z]);
  }
}
mesh(geo(pk, null, worldUV(pk, 10)), std({color: 0xa9c98a, map: GRASS, side: T.DoubleSide}), 0, 0, 0).castShadow = false;
for (let i = 0; i < 160; i++) { const a = rnd() * 6.283, r = 70 + rnd() * 160; trees.push([MED.x + Math.cos(a) * r, MED.z + Math.sin(a) * r]); }

// Panfilov Park's wooden Ascension Cathedral
const [CX, CZ] = POI.cathedral;
const cat = new T.Group(); cat.position.set(CX, 0, CZ); scene.add(cat);
const dome = (x, y, z, r, c) => { const m = mesh(new T.SphereGeometry(r, 14, 10), c, x, y, z, cat); m.scale.y = 1.35; box(0.15, 1.6, 0.15, 0xe6b422, x, y + r * 1.35 + 0.6, z, cat); };
box(14, 10, 20, 0xf6d7b0, 0, 5, 0, cat); box(15, 1, 21, 0xffffff, 0, 10.5, 0, cat);
box(6, 8, 6, 0xf6d7b0, 0, 15, 0, cat); dome(0, 20.5, 0, 3.2, 0x4fa3c7);
[[5, 7, 0x2f8f5b], [-5, 7, 0xe6b422], [5, -7, 0xe6b422], [-5, -7, 0x2f8f5b]].forEach(([x, z, c]) => { box(2.4, 2.5, 2.4, 0xf6d7b0, x, 12.2, z, cat); dome(x, 14.2, z, 1.5, c); });
box(5, 18, 5, 0xf6d7b0, 0, 9, 12, cat); dome(0, 19.6, 12, 2, 0x4fa3c7);
block(CX, CZ + 2.5, 7.5, 13);

// Republic Square and the Independence Monument
const [MX, MZ] = POI.monument, GOLD = 0xe6b422;
mesh(new T.CylinderGeometry(28, 28, 0.2, 40), 0xd8d2c4, MX, 0.1, MZ).castShadow = false;
box(10, 1.5, 10, 0xbdb6a6, MX, 0.75, MZ); box(6, 2, 6, 0xbdb6a6, MX, 2.5, MZ);
box(3, 26, 3, 0xf4f1e8, MX, 16.5, MZ);
box(3.4, 1.2, 1.2, GOLD, MX, 30.1, MZ);
mesh(new T.CylinderGeometry(0.45, 0.6, 2, 10), GOLD, MX, 31.7, MZ);
mesh(new T.SphereGeometry(0.45, 10, 8), GOLD, MX, 33.1, MZ);
mesh(new T.ConeGeometry(0.45, 1, 10), GOLD, MX, 33.9, MZ);
for (const s of [-1, 1]) box(0.2, 1.8, 0.9, GOLD, MX + s * 1.2, 31.6, MZ - 0.4).rotation.z = -s * 0.6;
block(MX, MZ, 5, 5);

// Kok-Tobe: TV tower and the cable car from the city
const [TX, TZ] = POI.tower, ty = height(TX, TZ);
for (let i = 0; i < 8; i++) mesh(new T.CylinderGeometry(2.6 - i * 0.28, 2.9 - i * 0.28, 22, 12), i % 2 ? 0xffffff : 0xd8342c, TX, ty + 11 + i * 22, TZ);
mesh(new T.CylinderGeometry(6, 6, 5, 16), 0xdddddd, TX, ty + 110, TZ);
block(TX, TZ, 3.5, 3.5);
const [LX, LZ] = POI.cableLow, lowY = height(LX, LZ), topY = height(...TOP);
for (const [x, z, y] of [[LX, LZ, lowY], [TOP[0], TOP[1], topY]]) { box(10, 6, 8, 0xe9e4da, x, y + 3, z); box(11, 0.6, 9, 0x2d5f73, x, y + 6.3, z); block(x, z, 5, 4); }
const cable = new T.Vector3(TOP[0] - LX, topY - lowY, TOP[1] - LZ);
const wire = mesh(new T.CylinderGeometry(0.08, 0.08, cable.length(), 4), 0x333333, (LX + TOP[0]) / 2, (lowY + topY) / 2 + 9, (LZ + TOP[1]) / 2, scene, false);
wire.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), cable.clone().normalize());
const cabin = box(3, 2.8, 3, 0xd8342c, 0, 0, 0); box(3.06, 1.1, 3.06, 0x22313f, 0, 0.4, 0, cabin);

// bus stops for the ride to Medeu
const BUS = onRoad(MX, MB[3] - 150);
const stop = (x, z) => { box(5, 0.3, 2, 0x2d5f73, x, 2.6, z); for (const s of [-1, 1]) box(0.2, 2.6, 0.2, 0x333333, x + s * 2.3, 1.3, z); box(1.6, 1, 0.1, 0xfec50c, x, 3.3, z); };
stop(BUS[0] + 6, BUS[1]); stop(MED.x - 8, MED.z - 90);
// the mountain road for bus 12, from the city stop up to Medeu
const ROUTE = [];
for (let i = 0; i <= 80; i++) {
  const u = i / 80, ax = BUS[0] + 6, az = BUS[1] + 10, bx = MED.x - 8, bz = MED.z - 100;
  ROUTE.push([ax + (bx - ax) * u + Math.sin(u * Math.PI * 2) * 80, az + (bz - az) * u]);
}
const routeAt = u => {
  const f = Math.min(Math.max(u, 0), 1) * (ROUTE.length - 1), i = Math.min(Math.floor(f), ROUTE.length - 2), a = ROUTE[i], b = ROUTE[i + 1], k = f - i;
  return {x: a[0] + (b[0] - a[0]) * k, z: a[1] + (b[1] - a[1]) * k, dx: b[0] - a[0], dz: b[1] - a[1]};
};
{
  const q = [];
  for (let i = 0; i + 1 < ROUTE.length; i++) {
    const [ax, az] = ROUTE[i], [bx, bz] = ROUTE[i + 1], L = Math.hypot(bx - ax, bz - az), nx = -(bz - az) / L * 4, nz = (bx - ax) / L * 4;
    q.push(ax + nx, 0.05, az + nz, ax - nx, 0.05, az - nz, bx - nx, 0.05, bz - nz, ax + nx, 0.05, az + nz, bx - nx, 0.05, bz - nz, bx + nx, 0.05, bz + nz);
    if (i % 2 === 0) for (const sd of [-1, 1]) trees.push([ax + nx * sd * (3 + rnd() * 5), az + nz * sd * (3 + rnd() * 5)]);
  }
  mesh(geo(q, null, worldUV(q, 8)), std({color: 0xd0d0d0, map: tex('asphalt_02.jpg'), side: T.DoubleSide}), 0, 0, 0).castShadow = false;
}
const bus = new T.Group(); scene.add(bus);
box(3, 2.6, 10, 0xf2c230, 0, 1.9, 0, bus); box(3.06, 0.9, 8.6, 0x22313f, 0, 2.5, -0.3, bus); box(3.08, 0.3, 10.04, 0x1f6fb2, 0, 1.2, 0, bus);
for (const [x, z] of [[-1.45, -3.3], [1.45, -3.3], [-1.45, 3.3], [1.45, 3.3]]) mesh(new T.CylinderGeometry(0.6, 0.6, 0.4, 14).rotateZ(Math.PI / 2), 0x111111, x, 0.6, z, bus);
const parkBus = u => { const r = routeAt(u); bus.position.set(r.x, 0, r.z); bus.rotation.y = Math.atan2(r.dx, r.dz) + (u ? Math.PI : 0); };
parkBus(0);

// Medeu ice rink among mountains
box(44, 0.3, 26, 0xe4f6ff, MED.x, 0.15, MED.z);
box(44, 6, 5, 0x9aa8b8, MED.x, 3, MED.z + 17); block(MED.x, MED.z + 17, 22, 2.5);
for (const s of [-1, 1]) { box(5, 5, 26, 0x9aa8b8, MED.x + s * 25, 2.5, MED.z); block(MED.x + s * 25, MED.z, 2.5, 13); }
const rock = std({color: 0x8a8f96, map: tex('concrete_floor_02.jpg', 6)}), snow = std({color: 0xffffff, map: tex('snow_02.jpg', 4)});
const peak = (x, z, h, r, m1 = rock, m2 = snow) => { mesh(new T.ConeGeometry(r, h, 8), m1, x, h / 2, z, scene, false); mesh(new T.ConeGeometry(r * 0.34, h * 0.32, 8), m2, x, h - h * 0.16 + 0.3, z, scene, false); };
for (let i = 0; i < 14; i++) { const a = i / 14 * 6.283; if (Math.sin(a) < -0.8) continue; peak(MED.x + Math.cos(a) * (300 + rnd() * 120), MED.z + Math.sin(a) * (300 + rnd() * 120), 150 + rnd() * 160, 120 + rnd() * 60); }
// the Trans-Ili Alatau range south of the city, seen from everywhere
const far1 = std({color: 0x9aaec2, fog: false}), far2 = std({color: 0xf4f8fb, fog: false});
for (let i = 0; i < 16; i++) { const x = MB[0] - 1500 + i * (MB[1] - MB[0] + 3000) / 15 + rnd() * 100; if (Math.abs(x - MED.x) > 650) peak(x, MB[3] + 1200 + rnd() * 300, 450 + rnd() * 400, 420 + rnd() * 200, far1, far2); }

// trees: leafy crowns in the city, Tian Shan spruces in the mountains (instanced, a few shapes each)
const isSpruce = z => z > MB[3] + 200;
const leafy = trees.filter(([, z]) => !isSpruce(z)), spruce = trees.filter(([, z]) => isSpruce(z));
const blob = new T.IcosahedronGeometry(1.6, 1), cone = new T.ConeGeometry(1.7, 3.2, 9);
const parts = [
  [leafy, new T.CylinderGeometry(0.22, 0.32, 3.4, 7), 0x6b4a32, [[0, 1.7, 0, 1]]],
  [leafy, blob, 0x4f7d3a, [[0, 4.2, 0, 1.25], [0.9, 3.6, 0.4, 0.9], [-0.8, 3.8, -0.5, 0.95], [0.1, 5.1, -0.2, 0.85]]],
  [spruce, new T.CylinderGeometry(0.2, 0.3, 2, 6), 0x5a3d28, [[0, 1, 0, 1]]],
  [spruce, cone, 0x2f5a3a, [[0, 2.6, 0, 1.25], [0, 4.2, 0, 1], [0, 5.6, 0, 0.75], [0, 6.8, 0, 0.5]]]
];
const mtx = new T.Matrix4(), tint = new T.Color();
for (const [list, g, c, pieces] of parts) {
  const im = new T.InstancedMesh(g, std({color: 0xffffff, flatShading: g === blob}), list.length * pieces.length);
  let n = 0;
  list.forEach(([x, z], i) => {
    const y = height(x, z), s = 0.8 + ((i * 7919) % 100) / 160, rot = new T.Matrix4().makeRotationY(i);
    tint.setHex(c).multiplyScalar(0.8 + ((i * 31) % 40) / 100);
    for (const [dx, dy, dz, k] of pieces) {
      mtx.makeScale(s * k, s * k, s * k).premultiply(rot).setPosition(x + dx * s, y + dy * s, z + dz * s);
      im.setMatrixAt(n, mtx); im.setColorAt(n++, tint);
    }
  });
  im.castShadow = im.receiveShadow = true; scene.add(im);
}

// lamps along the Arbat
const lampGeo = new T.SphereGeometry(0.45, 8, 6);
for (const r of MAP.r) {
  const [w, kind, ...c] = r;
  if (!kind || Math.hypot(c[0] - POI.arbat[0], c[1] - POI.arbat[1]) > 500) continue;
  for (let k = 0; k + 3 < c.length; k += 2) {
    const ax = c[k], az = c[k + 1], bx = c[k + 2], bz = c[k + 3], L = Math.hypot(bx - ax, bz - az);
    for (let d = 6; d < L; d += 16) for (const s of [-1, 1]) {
      const x = ax + (bx - ax) * d / L - (bz - az) / L * s * (w / 2 + 0.5), z = az + (bz - az) * d / L + (bx - ax) / L * s * (w / 2 + 0.5);
      box(0.18, 3.4, 0.18, 0x333333, x, 1.7, z); mesh(lampGeo, 0xfff3c4, x, 3.5, z);
    }
  }
}

// ---------- People ----------
// Characters are built in code from smooth shapes, with knees and elbows; `look` (in NPC above) picks clothes, hair and props.
// `lite` drops face details and shadows, for the many passers-by.
const SKIN = 0xd9a77c, skinMat = std({color: SKIN, roughness: 0.6});
const GEO = {}, G = (k, f) => GEO[k] || (GEO[k] = f()); // shared geometry: people are many
const V2 = (r, y) => new T.Vector2(r, y);
const lathe = pts => new T.LatheGeometry(pts.map(([r, y]) => V2(r, y)), 18);
function person(o, lite) {
  const g = new T.Group();
  const add = (k, f, c, x, y, z, p = g, s) => { const m = mesh(G(k, f), c, x, y, z, p, !lite); if (s) m.scale.set(...s); return m; };
  const ball = (r, c, x, y, z, p, s) => add('s' + r, () => new T.SphereGeometry(r, 16, 12), c, x, y, z, p, s);
  const cyl = (rt, rb, h, c, x, y, z, p) => add(`c${rt},${rb},${h}`, () => new T.CylinderGeometry(rt, rb, h, 14), c, x, y, z, p);
  const cube = (w, h, d, c, x, y, z, p) => add(`b${w},${h},${d}`, () => new T.BoxGeometry(w, h, d), c, x, y, z, p);
  const dome = (r, c, x, y, z, p, th = Math.PI / 2) => add(`d${r},${th}`, () => new T.SphereGeometry(r, 16, 8, 0, 6.283, 0, th), c, x, y, z, p);
  const pivot = (x, y, p = g) => { const q = new T.Group(); q.position.set(x, y, 0); p.add(q); return q; };
  const knees = [], elbows = [];
  // legs: hip -> thigh -> knee -> shin -> shoe
  const legs = [-0.17, 0.17].map(x => {
    const l = pivot(x, 1.85), k = pivot(0, -0.9, l); knees.push(k);
    cyl(0.16, 0.12, 0.92, o.pants, 0, -0.45, 0, l); if (!lite) ball(0.12, o.pants, 0, 0, 0, k);
    cyl(0.12, 0.085, 0.82, o.pants, 0, -0.4, 0, k);
    ball(1, o.boots, 0, -0.86, 0.07, k, [0.12, 0.1, 0.24]);
    if (o.extra === 'skater') cube(0.04, 0.05, 0.46, 0xb8c2cc, 0, -0.98, 0.07, k);
    return l;
  });
  ball(1, o.pants, 0, 1.84, 0, g, [0.34, 0.2, 0.24]); // hips
  // torso: a lathe profile (waist, chest, shoulders) flattened front to back
  add('torso', () => lathe([[0, 1.75], [0.34, 1.8], [0.35, 1.98], [0.32, 2.25], [0.39, 2.6], [0.41, 2.84], [0.33, 3], [0.14, 3.09], [0, 3.1]]), o.coat, 0, 0, 0, g, [1, 1, 0.68]);
  if (o.robe) {
    add('robe', () => lathe([[0, 0.3], [0.62, 0.3], [0.53, 0.9], [0.43, 1.6], [0.37, 2.2], [0, 2.2]]), o.coat, 0, 0, 0, g, [1, 1, 0.8]);
    cube(0.08, 1.9, 0.04, o.trim, 0, 1.25, 0.41).rotation.x = -0.1;
    cyl(0.39, 0.39, 0.1, 0xe6b422, 0, 2.02, 0).scale.z = 0.76;
  } else cyl(0.345, 0.345, 0.1, o.belt || 0x2a2a2a, 0, 1.97, 0).scale.z = 0.7;
  // arms: shoulder -> upper arm -> elbow -> forearm -> hand
  const arms = [-1, 1].map(s => {
    const a = pivot(s * 0.44, 2.88), e = pivot(0, -0.72, a); a.rotation.z = s * 0.08; elbows.push(e);
    ball(0.13, o.coat, 0, 0, 0, a); cyl(0.11, 0.095, 0.74, o.coat, 0, -0.36, 0, a);
    if (!lite) ball(0.095, o.coat, 0, 0, 0, e);
    cyl(0.092, 0.075, 0.66, o.coat, 0, -0.32, 0, e);
    if (o.trim) cyl(0.085, 0.085, 0.07, o.trim, 0, -0.6, 0, e);
    ball(1, skinMat, 0, -0.73, 0.01, e, [0.075, 0.1, 0.05]);
    return a;
  });
  // head
  cyl(0.1, 0.11, 0.24, skinMat, 0, 3.12, 0);
  const h = pivot(0, 3.38);
  ball(1, skinMat, 0, 0, 0, h, [0.23, 0.26, 0.245]); // skull
  ball(1, skinMat, 0, -0.11, 0.04, h, [0.18, 0.17, 0.19]); // jaw
  ball(1, 0xc99670, 0, -0.03, 0.23, h, [0.04, 0.06, 0.06]); // nose
  if (!lite) {
    for (const s of [-1, 1]) {
      ball(1, skinMat, s * 0.23, -0.01, 0, h, [0.025, 0.065, 0.045]); // ear
      ball(0.035, 0xf4f1ea, s * 0.085, 0.035, 0.195, h); ball(0.02, 0x2a1b10, s * 0.085, 0.035, 0.226, h); // eye
      cube(0.1, 0.022, 0.03, o.hair, s * 0.085, 0.1, 0.215, h).rotation.z = -s * 0.12; // brow
    }
    cube(0.085, 0.02, 0.02, 0xa0524a, 0, -0.145, 0.205, h); // lips
  }
  const hair = add('hair', () => new T.SphereGeometry(0.255, 16, 10, 0, 6.283, 0, 1.75), o.hair, 0, 0.02, -0.025, h, [0.96, 1.06, 1.04]);
  hair.rotation.x = -0.4; // hairline sits back from the forehead
  if (o.beard) { ball(1, o.beard, 0, -0.17, 0.08, h, [0.17, 0.19, 0.15]); cube(0.15, 0.03, 0.03, o.beard, 0, -0.095, 0.225, h); }
  if (o.mustache) cube(0.15, 0.03, 0.03, o.hair, 0, -0.095, 0.225, h);
  if (o.hat === 'skullcap') { dome(0.262, 0x1d1d2b, 0, 0.05, 0, h); cyl(0.265, 0.265, 0.045, 0xc9a227, 0, 0.07, 0, h); }
  if (o.hat === 'khan') { cyl(0.29, 0.28, 0.16, 0x5a3b22, 0, 0.18, 0, h); add('khan', () => new T.ConeGeometry(0.24, 0.5, 14), 0x8a1c2b, 0, 0.5, 0, h); ball(0.06, 0xe6b422, 0, 0.76, 0, h); ball(0.07, 0xffffff, 0, 0.84, 0, h); }
  if (o.hat === 'officer') {
    cyl(0.26, 0.26, 0.07, 0x8b1e2d, 0, 0.17, 0, h); cyl(0.31, 0.26, 0.13, o.coat, 0, 0.27, 0, h);
    cube(0.28, 0.025, 0.15, 0x1a1a1a, 0, 0.15, 0.24, h); cube(0.06, 0.06, 0.02, 0xd8342c, 0, 0.26, 0.29, h);
  }
  if (o.hat === 'ballcap') { dome(0.265, 0xfec50c, 0, 0.05, 0, h); cube(0.28, 0.025, 0.18, 0xfec50c, 0, 0.08, 0.29, h); }
  if (o.hat === 'ponytail') { ball(0.1, o.hair, 0, 0.05, -0.27, h); cyl(0.05, 0.03, 0.4, o.hair, 0, -0.17, -0.31, h); cyl(0.14, 0.14, 0.1, 0xd8342c, 0, -0.3, 0, h); }
  if (o.extra === 'officer' || o.extra === 'uniform') for (const s of [-1, 1]) cube(0.2, 0.04, 0.16, o.extra === 'uniform' ? 0xe6b422 : 0x5a5c38, s * 0.36, 3.0, 0);
  if (o.extra === 'officer') cube(0.07, 1.0, 0.04, o.belt, 0, 2.45, 0.28).rotation.z = 0.6;
  if (o.extra === 'uniform') for (let i = 0; i < 4; i++) ball(0.035, 0xe6b422, 0, 2.75 - i * 0.18, 0.275);
  if (o.extra === 'sword') { cube(0.05, 1.0, 0.08, 0xc0c6cc, -0.42, 1.4, 0.15).rotation.z = 0.25; cube(0.2, 0.05, 0.08, 0xe6b422, -0.31, 1.88, 0.15); }
  if (o.extra === 'book') cube(0.28, 0.36, 0.08, 0x6b2a1a, 0, -0.72, 0.1, elbows[0]);
  if (o.extra === 'backpack') cube(0.55, 0.7, 0.26, 0xfec50c, 0, 2.45, -0.38);
  g.userData = {legs, arms, knees, elbows}; g.scale.setScalar(0.6);
  scene.add(g); return g;
}
function animate(g, walk, t, talking) {
  const {legs, arms, knees, elbows} = g.userData, s = Math.sin(t * 9) * walk, c = Math.cos(t * 9) * walk;
  legs[0].rotation.x = s * 0.6; legs[1].rotation.x = -s * 0.6;
  knees[0].rotation.x = 0.05 + Math.max(0, -c) * 0.9; knees[1].rotation.x = 0.05 + Math.max(0, c) * 0.9; // the knee lifts the foot as the leg swings forward
  arms[0].rotation.x = -s * 0.5; arms[1].rotation.x = talking ? -0.9 + Math.sin(t * 4) * 0.25 : s * 0.5;
  elbows[0].rotation.x = -0.15 - walk * 0.35; elbows[1].rotation.x = talking ? -0.7 : -0.15 - walk * 0.35;
}
function label(text, g) {
  const c = document.createElement('canvas'); c.width = 512; c.height = 96;
  const x = c.getContext('2d'); x.font = '600 42px Rubik, sans-serif';
  const w = x.measureText(text).width + 40;
  x.fillStyle = 'rgba(13,43,69,.85)'; x.fillRect((512 - w) / 2, 10, w, 76);
  x.fillStyle = '#fff'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(text, 256, 50);
  const tx = new T.CanvasTexture(c); tx.encoding = T.sRGBEncoding;
  const s = new T.Sprite(new T.SpriteMaterial({map: tx, depthTest: false, toneMapped: false}));
  s.scale.set(8, 1.5, 1); s.position.y = 4.8; g.add(s); return s;
}
for (const [id, n] of Object.entries(NPC)) {
  n.x = POI[n.at][0] + n.dx; n.z = POI[n.at][1] + n.dz;
  n.g = person(n.look); n.g.position.set(n.x, height(n.x, n.z), n.z);
  n.g.rotation.y = Math.PI; n.tag = label(n.name, n.g); n.id = id;
}
const player = person({coat: 0x00afca, pants: 0x34507a, boots: 0xf2f2f2, hair: 0x2b1d14, hat: 'ballcap', extra: 'backpack'});
const sabre = box(0.05, 0.08, 1.6, 0xd6dde4, 0, -0.73, 0.8, player.userData.elbows[1]); sabre.visible = false;
// first person: the camera is the hero's eyes; the sabre in your hand hangs off the camera
scene.add(camera);
const hand = new T.Group(); hand.position.set(0.45, -0.42, -0.8); camera.add(hand);
mesh(new T.BoxGeometry(0.025, 0.05, 1.1), std({color: 0xe8eef4, metalness: 0.8, roughness: 0.25}), 0, 0, -0.62, hand, false);
mesh(new T.BoxGeometry(0.22, 0.04, 0.05), 0xe6b422, 0, 0, -0.06, hand, false);
mesh(new T.CylinderGeometry(0.035, 0.035, 0.2, 8).rotateX(Math.PI / 2), 0x5a3b22, 0, 0, 0.06, hand, false);
let pitch = 0;

// horses: a galloping glTF horse (morph animation) for the player and the shadow riders
const dataBuf = u => Uint8Array.from(atob(u.split(',')[1]), ch => ch.charCodeAt(0)).buffer;
let HORSE = null; const waiting = [];
const shadowHorse = std({color: 0x2b2340, emissive: 0x2a1650, morphTargets: true});
function fillHorse(g) {
  const m = HORSE.mesh.clone(); m.scale.setScalar(0.0165); m.castShadow = true;
  if (g.userData.shadow) m.material = shadowHorse;
  g.add(m); g.userData.mix = new T.AnimationMixer(m); g.userData.mix.clipAction(HORSE.clip).play();
}
new T.GLTFLoader().parse(dataBuf(ASSETS['Horse.glb']), '', gl => {
  HORSE = {mesh: gl.scene.getObjectByProperty('isMesh', true), clip: gl.animations[0]}; waiting.splice(0).forEach(fillHorse);
});
function horse(shadow) { const g = new T.Group(); g.userData.shadow = shadow; scene.add(g); HORSE ? fillHorse(g) : waiting.push(g); return g; }
const gallop = (h, run, t) => h.userData.mix && h.userData.mix.setTime(run ? t * 1.2 : 0);
const RIDE_Y = 0.8; // seat height on a horse, in world units
const seat = (p, on) => p.userData.legs.forEach((l, i) => { l.rotation.set(on ? -0.5 : 0, 0, on ? (i ? 0.6 : -0.6) : 0); p.userData.knees[i].rotation.x = on ? 1 : 0; p.userData.elbows[i].rotation.x = on ? -0.6 : 0; });
const myHorse = horse(false); myHorse.visible = false;
// Oblivion's creatures are glowing purple shadows
const shadowMat = std({color: 0x2b2340, emissive: 0x2a1650});
const shade = g => { g.traverse(m => { if (m.isMesh) m.material = m.morphTargetInfluences ? shadowHorse : shadowMat; }); return g; };
function rider() {
  const g = new T.Group(), h = horse(true), p = person({coat: 0, pants: 0, boots: 0, hair: 0, hat: 'khan', extra: 'sword'});
  g.add(h, p); p.position.y = RIDE_Y; seat(p, true); g.userData.h = h; scene.add(shade(g)); return g;
}
const SH = {g: shade(person({coat: 0, robe: 1, trim: 0, pants: 0, boots: 0, hair: 0, beard: 0, hat: 'skullcap', extra: 'book'}))}; // the Shadow Akyn
SH.g.visible = false;

const marker = mesh(new T.OctahedronGeometry(0.7), 0xfec50c, 0, 0, 0, scene, false);
const beam = new T.Mesh(new T.CylinderGeometry(1.2, 1.2, 120, 12, 1, true), new T.MeshBasicMaterial({color: 0xfec50c, transparent: true, opacity: 0.22, depthWrite: false, side: T.DoubleSide}));
scene.add(beam);

// ---------- Traffic: cars and passers-by, kept near the player so the city feels alive ----------
// Each road becomes a lane list; agents move along one road and turn back at its end.
const LANES = [[], []]; // [car lanes, walking lanes]: {r: road points, i: segment}
const ROADS = MAP.r.map(([w, kind, ...c]) => { const p = []; for (let k = 0; k < c.length; k += 2) p.push([c[k], c[k + 1]]); return {w, kind, p}; });
ROADS.forEach(r => {
  if (zoneOf(...r.p[0]) !== 'city') return;
  for (let i = 0; i + 1 < r.p.length; i++) {
    if (!r.kind && r.w >= 5) LANES[0].push({r, i});
    if (r.kind || r.w >= 5) LANES[1].push({r, i});
  }
});
const CAR_COLORS = [0xffffff, 0xd8d8d8, 0x1a1a1a, 0x2b4f8a, 0xb3242d, 0x8a8f96, 0xf2c230, 0x3d6b3a];
// a car: glossy body, a tapered glass cabin (a 4-sided frustum turned square) and four wheels
const carBody = new T.InstancedMesh(new T.BoxGeometry(2.2, 0.85, 4.6), std({roughness: 0.35, metalness: 0.4}), 60);
const carTop = new T.InstancedMesh(new T.CylinderGeometry(0.72, 1, 0.75, 4).rotateY(Math.PI / 4).scale(1.45, 1, 1.85), std({color: 0x1c2630, roughness: 0.12, metalness: 0.7}), 60);
const carWheel = new T.InstancedMesh(new T.CylinderGeometry(0.42, 0.42, 0.32, 14).rotateZ(Math.PI / 2), M(0x151515), 240);
const WHEELS = [[-1, 1.5], [1, 1.5], [-1, -1.5], [1, -1.5]];
for (const m of [carBody, carTop, carWheel]) { m.castShadow = true; m.frustumCulled = false; scene.add(m); } // instances move all over the map
const dummy = new T.Object3D();
const HAIR = [0x2b1d14, 0x111111, 0x4a3020, 0x6b4a2a];
const pick = a => a[Math.floor(rnd() * a.length)];
const walker = () => person({coat: pick(CAR_COLORS), pants: pick([0x2a2f3a, 0x3b4a6b, 0x55504a, 0x1a1a1a]), boots: pick([0x1a1a1a, 0xf2f2f2, 0x5a3b22]), hair: pick(HAIR),
  hat: pick(['', '', '', 'ponytail', 'ballcap'])}, true);
const cars = Array.from({length: 60}, (_, k) => ({car: true, k, speed: 0}));
const walkers = Array.from({length: 28}, () => ({g: walker(), speed: 0}));
const segLen = a => Math.hypot(a.r.p[a.i + 1][0] - a.r.p[a.i][0], a.r.p[a.i + 1][1] - a.r.p[a.i][1]) || 1;
function place(a) { // put an agent on a random lane near the player, out of sight if none fits
  const L = LANES[a.car ? 0 : 1];
  for (let n = 0; n < 40; n++) {
    const o = L[Math.floor(Math.random() * L.length)], [x, z] = o.r.p[o.i], d = Math.hypot(x - S.x, z - S.z);
    if (d < (a.car ? 220 : 110) && d > (a.car ? 40 : 15)) {
      Object.assign(a, {r: o.r, i: o.i, t: Math.random(), dir: Math.random() < 0.5 ? 1 : -1, side: (Math.random() < 0.5 ? 1 : -1), speed: a.car ? 14 + Math.random() * 10 : 2.5 + Math.random() * 1.5, on: true});
      return;
    }
  }
  a.on = false;
}
function move(a, dt) {
  let left = a.speed * dt;
  while (left > 0) {
    const L = segLen(a), room = (a.dir > 0 ? 1 - a.t : a.t) * L;
    if (left < room) { a.t += a.dir * left / L; break; }
    left -= room;
    const next = a.i + a.dir;
    if (next < 0 || next + 1 >= a.r.p.length) a.dir *= -1; // end of the road: turn back
    else { a.i = next; a.t = a.dir > 0 ? 0 : 1; }
  }
  const [ax, az] = a.r.p[a.i], [bx, bz] = a.r.p[a.i + 1], l = segLen(a), fx = (bx - ax) / l * a.dir, fz = (bz - az) / l * a.dir;
  // cars keep to the right; walkers use the pavement (or either side of a walking street)
  const off = a.car ? a.r.w / 4 : a.r.kind ? a.r.w / 3 * a.side : a.r.w / 2 + 0.8;
  const ws = a.car ? 1 : a.side;
  a.x = ax + (bx - ax) * a.t - fz * off * ws; a.z = az + (bz - az) * a.t + fx * off * ws; a.yaw = Math.atan2(fx, fz);
}
function traffic(dt, t) {
  const city = zoneOf(S.x, S.z) === 'city';
  for (const a of [...cars, ...walkers]) {
    if (!a.on || Math.hypot(a.x - S.x, a.z - S.z) > (a.car ? 280 : 150)) { if (city) place(a); else a.on = false; if (a.on) move(a, 0); }
    if (!a.on) continue;
    // stop for the player instead of driving through them
    const dx = S.x - a.x, dz = S.z - a.z, ahead = dx * Math.sin(a.yaw) + dz * Math.cos(a.yaw), near = Math.hypot(dx, dz) < (a.car ? 7 : 2.5) && ahead > 0;
    if (!near && playing) move(a, dt);
    const y = height(a.x, a.z);
    if (a.car) {
      const sn = Math.sin(a.yaw), cs = Math.cos(a.yaw);
      dummy.rotation.set(0, a.yaw, 0);
      dummy.position.set(a.x, y + 0.75, a.z); dummy.updateMatrix(); carBody.setMatrixAt(a.k, dummy.matrix);
      dummy.position.set(a.x - sn * 0.25, y + 1.55, a.z - cs * 0.25); dummy.updateMatrix(); carTop.setMatrixAt(a.k, dummy.matrix);
      WHEELS.forEach(([wx, wz], j) => { dummy.position.set(a.x + cs * wx + sn * wz, y + 0.42, a.z - sn * wx + cs * wz); dummy.updateMatrix(); carWheel.setMatrixAt(a.k * 4 + j, dummy.matrix); });
    } else {
      a.g.position.set(a.x, y, a.z); a.g.rotation.y = a.yaw;
      animate(a.g, near ? 0 : 0.8, t * 0.8 + a.speed * 10);
    }
  }
  for (const a of cars) if (!a.on) { dummy.position.set(0, -50, 0); dummy.updateMatrix(); carBody.setMatrixAt(a.k, dummy.matrix); carTop.setMatrixAt(a.k, dummy.matrix); for (let j = 0; j < 4; j++) carWheel.setMatrixAt(a.k * 4 + j, dummy.matrix); }
  for (const a of walkers) a.g.visible = !!a.on;
  carBody.instanceMatrix.needsUpdate = carTop.instanceMatrix.needsUpdate = carWheel.instanceMatrix.needsUpdate = true;
}
cars.forEach(a => carBody.setColorAt(a.k, new T.Color(CAR_COLORS[a.k % CAR_COLORS.length])));

// ---------- Items ----------
const ITEM = {
  page: () => new T.Mesh(new T.BoxGeometry(1.2, 0.08, 1.6), std({color: 0xffffff, emissive: 0x666655})),
  gold: () => new T.Mesh(new T.OctahedronGeometry(0.8), std({color: GOLD, emissive: 0x5a4200})),
  map: () => new T.Mesh(new T.BoxGeometry(1.6, 0.1, 1.2), std({color: 0xd8b27a, emissive: 0x3a2a10})),
  compass: () => new T.Mesh(new T.CylinderGeometry(0.7, 0.7, 0.25, 16), std({color: 0xc0c6cc, emissive: 0x333a40}))
};
const ringGeo = new T.RingGeometry(1.4, 1.9, 24).rotateX(-Math.PI / 2), ringMat = new T.MeshBasicMaterial({color: 0xfec50c});
let items = [];
function spawn() {
  items.forEach(i => scene.remove(i.g)); items = [];
  const st = STAGES[S.stage];
  if (!st || !st.task || S.phase !== 'task') return;
  st.task.items.forEach(([kind, at, dx, dz, name], k) => {
    if (S.got.includes(k)) return;
    const [x, z] = onRoad(POI[at][0] + dx, POI[at][1] + dz);
    const g = new T.Group(), m = ITEM[kind](); g.scale.setScalar(0.7); m.castShadow = true;
    m.position.y = 1.5; g.add(m);
    const r = new T.Mesh(ringGeo, ringMat); r.position.y = 0.15; g.add(r);
    g.position.set(x, height(x, z), z); scene.add(g);
    items.push({k, x, z, name, g, m});
  });
}

// ---------- State ----------
const KEY = 'almaty-quest-2';
const START = onRoad(POI.arbat[0] - 30, POI.arbat[1]);
const fresh = () => ({stage: 0, phase: 'meet', got: [], x: START[0], z: START[1], yaw: Math.atan2(POI.arbat[0] - START[0], POI.arbat[1] - START[1]), t0: Date.now()});
let S = fresh();
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} };
function valid(s) {
  return s && Number.isInteger(s.stage) && s.stage >= 0 && s.stage < STAGES.length && ['meet', 'task', 'return'].includes(s.phase) &&
    Array.isArray(s.got) && isFinite(s.x) && isFinite(s.z) && isFinite(s.yaw) && isFinite(s.t0);
}

function objective() {
  mist();
  const st = STAGES[S.stage], n = NPC[st.npc];
  $('objT').textContent = S.phase === 'task' ? `${st.task.label} (${S.got.length}/${st.task.items.length})`
    : S.phase === 'return' ? `Return to ${n.name}` : `Find ${n.name} ${n.where}`;
}
function target() {
  if (mg && mg.gate) return mg.gate();
  const st = STAGES[S.stage];
  if (S.phase === 'task' && items.length) {
    let best = items[0];
    for (const i of items) if (Math.hypot(i.x - S.x, i.z - S.z) < Math.hypot(best.x - S.x, best.z - S.z)) best = i;
    return best;
  }
  return NPC[st.npc];
}
// Rides between the city, Kok-Tobe and Medeu; `guide` picks the ride when the goal is in another area.
const cableAt = u => ({x: LX + (TOP[0] - LX) * u, y: lowY + (topY - lowY) * u + 7.5, z: LZ + (TOP[1] - LZ) * u});
const TRAVEL = [
  {zone: 'city', to: 'koktobe', x: LX, z: LZ + 6, dest: [TOP[0] + 12, TOP[1] + 10], from: TOP, name: 'ride the cable car up to Kok-Tobe', ride: 'Riding the cable car… (Space to skip)', cable: u => cableAt(u), dur: 10},
  {zone: 'koktobe', to: 'city', x: TOP[0], z: TOP[1] + 6, dest: onRoad(LX, LZ + 16), from: [LX, LZ], name: 'ride the cable car down to the city', ride: 'Riding the cable car… (Space to skip)', cable: u => cableAt(1 - u), dur: 10},
  {zone: 'city', to: 'medeu', x: BUS[0] + 6, z: BUS[1] + 2.5, dest: [MED.x - 8, MED.z - 80], from: [MED.x - 8, MED.z - 90], name: 'tap your Onay card and take bus 12 to Medeu', ride: 'Bus 12 climbs into the mountains… (Space to skip)', bus: u => u, dur: 14},
  {zone: 'medeu', to: 'city', x: MED.x - 8, z: MED.z - 87.5, dest: [BUS[0] + 6, BUS[1] - 3], from: [BUS[0] + 6, BUS[1]], name: 'take bus 12 back to the city', ride: 'Back to the city… (Space to skip)', bus: u => 1 - u, dur: 14}
];
function guide() {
  const tg = target(), pz = zoneOf(S.x, S.z), tz = zoneOf(tg.x, tg.z);
  return pz === tz ? tg : TRAVEL.find(t => t.zone === pz && t.to === tz) || TRAVEL.find(t => t.zone === pz && t.to === 'city');
}
let riding = null; // {tp, u}: a cable car or bus ride in progress
function travel(tp) { riding = {tp, u: 0}; toast(tp.ride); sfx('pick'); if (tp.bus) player.visible = false; }
function arrive() {
  const tp = riding.tp; riding = null; player.visible = true;
  [S.x, S.z] = tp.dest; S.yaw = Math.atan2(S.x - tp.from[0], S.z - tp.from[1]); save();
}
let toastT;
function toast(t) { const e = $('toast'); e.textContent = t; e.style.opacity = 1; clearTimeout(toastT); toastT = setTimeout(() => e.style.opacity = 0, 2200); }

// ---------- Dialogue ----------
let dlg = null, speaker = null, muted = false;
const voice = new Audio();
function speak(text) { voice.pause(); if (muted || !speaker) return; voice.src = `audio/${speaker}-${hash(text)}.mp3`; voice.play().catch(() => {}); }
const unlock = () => document.pointerLockElement && document.exitPointerLock();
function showLine() { unlock(); $('dlg').hidden = false; $('ch').innerHTML = ''; $('nx').hidden = false; $('txt').textContent = dlg.lines[dlg.i]; speak(dlg.lines[dlg.i]); $('nx').focus(); }
function say(name, lines, then) { dlg = {lines, i: 0, then}; $('who').textContent = name; showLine(); }
function closeDlg() { voice.pause(); dlg = null; $('dlg').hidden = true; $('tbar').hidden = true; canvas.focus(); }
function advance() {
  if (!dlg || dlg.q) return;
  if (++dlg.i < dlg.lines.length) return showLine();
  const then = dlg.then; closeDlg(); then && then();
}
function ask(name, q, opts, a, then) {
  unlock();
  dlg = {q: true}; $('who').textContent = name; $('txt').textContent = q; speak(q); $('nx').hidden = true; $('dlg').hidden = false;
  $('ch').innerHTML = opts.map((o, k) => `<button data-k="${k}">${k + 1}. ${o}</button>`).join('');
  $('ch').querySelectorAll('button').forEach(b => b.onclick = () => {
    if (+b.dataset.k === a) { toast('Correct!'); sfx('pick'); closeDlg(); then(); }
    else { b.disabled = true; $('txt').textContent = q + ' Not quite, try again!'; }
  });
  $('ch').querySelector('button').focus();
}
function quiz(name, qs, i, then) {
  if (i >= qs.length) return then();
  const [q, o, a] = qs[i];
  ask(name, quizLine(i, qs.length, q), o, a, () => quiz(name, qs, i + 1, then));
}
function card(title) { const c = $('card'); c.textContent = title; c.classList.remove('show'); void c.offsetWidth; c.classList.add('show'); sfx('chapter'); }
function nextStage() { S.stage++; S.phase = 'meet'; S.got = []; objective(); save(); card(STAGES[S.stage].title); }
// after the task: the mini-game, then the quiz, then the hero's farewell
function rest(st) {
  const n = NPC[st.npc], games = [].concat(st.game || []);
  const end = () => { speaker = st.npc; say(n.name, st.done, S.stage === STAGES.length - 1 ? finish : nextStage); };
  const test = then => st.quiz ? quiz(n.name, st.quiz, 0, then) : then();
  const game = (i, then) => { // the chapter's games, one after another
    const g = games[i]; if (!g) return then();
    const run = () => GAMES[g.type](ok => { mg = null; speaker = st.npc; say(n.name, ok ? g.win : g.lose, ok ? () => game(i + 1, then) : run); }, g);
    speaker = st.npc; say(n.name, g.intro, run);
  };
  if (games[0] && games[0].afterQuiz) test(() => game(0, end)); else game(0, () => test(end));
}
function talk(id) {
  const st = STAGES[S.stage], n = NPC[id];
  S.yaw = Math.atan2(n.x - S.x, n.z - S.z); // face the person you talk to
  speaker = id;
  if (st.npc !== id) {
    const idx = STAGES.findIndex(s => s.npc === id);
    return say(n.name, [idx < S.stage ? IDLE.past : IDLE.future]);
  }
  if (S.phase === 'meet') say(n.name, st.talk, () => {
    if (st.task) { S.phase = 'task'; S.got = []; spawn(); objective(); save(); toast(st.task.label + '!'); }
    else rest(st);
  });
  else if (S.phase === 'task') say(n.name, [`Keep looking! You have found ${S.got.length} of ${st.task.items.length}.`]);
  else rest(st);
}
function finish() {
  const min = Math.max(1, Math.round((Date.now() - S.t0) / 60000));
  $('endT').textContent = `In ${min} min you crossed Almaty, from the Arbat to Medeu. You met Abai Kunanbaiuly, Bauyrzhan Momyshuly, Abylai Khan, Shokan Valikhanov and Aruzhan, won an aitys, rode with the khan, outran a mudflow${S.mem ? `, caught ${S.mem} memory thie${S.mem > 1 ? 'ves' : 'f'}` : ''} and defeated the Shadow Akyn. The city remembers, thanks to you!`;
  unlock(); $('end').hidden = false; playing = false; mist(true); sfx('cheer');
  try { localStorage.removeItem(KEY); } catch (e) {}
}

// ---------- Mini-games ----------
let mg = null; // the running mini-game; mg.win() finishes it at once (used by the self-check)
const GAMES = {
  aitys(done) {
    const a = NPC.abai; let r = 0, score = 0;
    SH.x = 2 * a.x - S.x; SH.z = 2 * a.z - S.z; SH.g.position.set(SH.x, height(SH.x, SH.z), SH.z); SH.g.visible = true;
    SH.g.rotation.y = Math.atan2(S.x - SH.x, S.z - SH.z);
    $('crowd').hidden = false; $('crowdV').style.width = '50%';
    const round = () => {
      if (r === AITYS.length) { SH.g.visible = false; $('crowd').hidden = true; closeDlg(); return done(score >= 2); }
      const [verse, good, ...bad] = AITYS[r], opts = [good, ...bad].sort(() => Math.random() - 0.5);
      const pick = k => {
        if (!mg) return;
        mg = null; r++; const ok = opts[k] === good; score += ok;
        $('who').textContent = 'You'; $('txt').textContent = k < 0 ? '…' : opts[k]; $('ch').innerHTML = ''; $('tbar').hidden = true;
        $('crowdV').style.width = (50 + (score - (r - score)) * 16) + '%';
        toast(ok ? 'The crowd cheers!' : k < 0 ? 'Too slow! The crowd is silent…' : 'The crowd is not impressed…'); sfx(ok ? 'cheer' : 'boo');
        setTimeout(round, 2600);
      };
      speaker = 'shadow'; mg = {type: 'aitys', left: 20, pick, win: () => pick(opts.indexOf(good))};
      unlock(); dlg = {q: true}; $('who').textContent = SHADOW_NAME; $('txt').textContent = verse; speak(verse);
      $('nx').hidden = true; $('dlg').hidden = false; $('tbar').hidden = false;
      $('ch').innerHTML = opts.map((o, k) => `<button data-k="${k}">${k + 1}. ${o.replace('\n', ' / ')}</button>`).join('');
      $('ch').querySelectorAll('button').forEach(b => b.onclick = () => pick(+b.dataset.k));
      $('ch').querySelector('button').focus();
    };
    round();
  },
  battle(done) {
    const foes = riders(8);
    const champ = riders(1)[0]; champ.g.scale.setScalar(1.35); Object.assign(champ, {hp: 5, size: 0.8, wait: 16, name: TAUNT.champion});
    fight(done, {mounted: true, label: 'Drive away the shadow riders', foes: [...foes, champ]});
  },
  duel(done, g) { // a chapter guardian: one big shadow on foot, on open ground; the camera turns to face it
    const clear = a => [4, 8, 12, 16].every(d => !blocked(S.x + Math.sin(a) * d, S.z + Math.cos(a) * d)); // nothing between you and it
    const a = [Math.PI, Math.PI / 2, -Math.PI / 2, 0, 3 * Math.PI / 4, -3 * Math.PI / 4, Math.PI / 4, -Math.PI / 4].map(d => S.yaw + d).find(clear) ?? S.yaw;
    S.yaw = a; fight(done, {label: TAUNT[g.foe], foes: [giant(g.foe, S.x + Math.sin(a) * 16, S.z + Math.cos(a) * 16)]});
  },
  mudflow(done) {
    const x0 = MED.x - 8, pts = [60, 110, 160, 205].map(d => [x0, MED.z - d]), rocks = [];
    S.yaw = Math.PI; // face down the valley, away from the mud
    let wz = MED.z + 28, rt = 1;
    const wave = mesh(new T.BoxGeometry(110, 8, 14), 0x5b4632, MED.x, 4, wz, scene, false);
    course(ok => { scene.remove(wave); rocks.forEach(r => scene.remove(r.m)); done(ok); }, 'mudflow', 'Run from the mudflow', 45, pts, ([x, z]) => {
      const mat = new T.MeshBasicMaterial({color: 0xffffff}); return {o: mesh(new T.TorusGeometry(2.6, 0.25, 8, 24), mat, x, 2.6, z, scene, false), mat};
    });
    const base = mg.update;
    mg.update = function (dt, t) {
      wz -= dt * 15; wave.position.set(MED.x, 4 + Math.sin(t * 5) * 0.4, wz); // a little slower than running, faster than walking
      if ((rt -= dt) <= 0) { // boulders roll down the slopes across the path ahead
        rt = 0.9; const s = Math.random() < 0.5 ? -1 : 1;
        rocks.push({m: mesh(G('rock', () => new T.DodecahedronGeometry(1.4)), 0x6b5a48, S.x + s * 26, 1.4, S.z - 22 - Math.random() * 18), v: -s * 16});
      }
      for (const r of rocks) {
        r.m.position.x += r.v * dt; r.m.rotation.z -= r.v * dt * 0.7;
        if (!r.hit && Math.hypot(r.m.position.x - S.x, r.m.position.z - S.z) < 2.4) { r.hit = 1; ouch(); S.z += 5; toast('Ouch! A boulder!'); }
      }
      if (S.z > wz - 7) { toast('The mud caught you!'); return this.lose(); }
      base.call(this, dt, t);
      if (mg === this) $('objT').textContent += ` · mud ${Math.round((wz - 7 - S.z) * 2)} m behind!`;
    };
  },
  finale(done) { // the last battle: break the shield with memory, beat the shadow army, then the giant himself
    const phases = [
      next => {
        SH.x = S.x + Math.sin(S.yaw) * 13; SH.z = S.z + Math.cos(S.yaw) * 13;
        SH.g.position.set(SH.x, height(SH.x, SH.z), SH.z); SH.g.rotation.y = Math.atan2(S.x - SH.x, S.z - SH.z); SH.g.scale.setScalar(1.4); SH.g.visible = true;
        const shield = mesh(new T.SphereGeometry(4.5, 24, 16), new T.MeshBasicMaterial({color: 0x9b6bff, transparent: true, opacity: 0.45, depthWrite: false}), 0, 1.85, 0, SH.g, false);
        shield.scale.setScalar(1 / 1.4);
        const q = i => {
          if (i === FINAL_QUIZ.length) { SH.g.remove(shield); sfx('cheer'); toast('The shield of forgetting is broken!'); return next(); }
          const [qq, o, a] = FINAL_QUIZ[i]; speaker = 'shadow';
          ask(SHADOW_NAME, quizLine(i, FINAL_QUIZ.length, qq), o, a, () => { shield.material.opacity -= 0.13; sfx('hit'); q(i + 1); });
        };
        q(0);
      },
      next => { toast('He calls his shadow army!'); fight(ok => ok ? next() : done(false), {mounted: true, label: 'Defeat the shadow army', foes: riders(6)}); },
      next => {
        SH.g.visible = false; dusk(true); toast('Oblivion darkens the sky. Finish him!');
        fight(ok => { dusk(false); ok ? next() : done(false); }, {label: TAUNT.akyn, foes: [giant('akyn', SH.x, SH.z)]});
      }
    ];
    const go = () => { if (finaleAt === phases.length) { finaleAt = 0; SH.g.scale.setScalar(0.6); return done(true); } phases[finaleAt](() => { finaleAt++; go(); }); };
    go();
  },
  race(done) {
    const pts = Array.from({length: 10}, (_, i) => { const a = (i + 1) / 10 * 6.283; return [MED.x + Math.sin(a) * 16, MED.z - Math.cos(a) * 9, Math.atan2(Math.cos(a) * 16, Math.sin(a) * 9)]; });
    course(done, 'race', 'Skate through the gates', 30, pts, ([x, z, r]) => {
      const mat = new T.MeshBasicMaterial({color: 0xffffff}), o = mesh(new T.TorusGeometry(2.2, 0.25, 8, 24), mat, x, 2.2, z, scene, false);
      o.rotation.y = r; return {o, mat};
    });
  },
  courier(done) {
    const [cx, cz] = POI.cathedral;
    course(done, 'courier', 'Deliver the orders', 45, [[70, 30], [-60, 50], [0, -75]].map(([dx, dz]) => onRoad(cx + dx, cz + dz)), ([x, z]) => {
      const o = new T.Group(), mat = new T.MeshBasicMaterial({color: 0xffffff});
      o.add(person(NPC.momysh.look)); mesh(ringGeo, mat, 0, 0.15, 0, o, false);
      o.position.set(x, height(x, z), z); scene.add(o); return {o, mat};
    });
  },
  stealth(done) {
    const start = [S.x, S.z], C = [TOP[0] - 30, TOP[1] + 40], cy = height(...C);
    const chest = new T.Group(); box(1.6, 1, 1, 0x6b3a1a, 0, 0.5, 0, chest); box(1.7, 0.2, 1.1, 0xe6b422, 0, 1, 0, chest);
    mesh(ringGeo, ringMat, 0, 0.15, 0, chest, false); chest.position.set(C[0], cy, C[1]); scene.add(chest);
    const vx = C[0] - start[0], vz = C[1] - start[1], L = Math.hypot(vx, vz), px = -vz / L, pz = vx / L;
    const coneMat = new T.MeshBasicMaterial({color: 0xff3b3b, transparent: true, opacity: 0.35, depthWrite: false, side: T.DoubleSide});
    const guards = [0.3, 0.55, 0.8].map((f, k) => {
      const g = new T.Group(); g.add(shade(person({coat: 0, pants: 0, boots: 0, hair: 0, hat: 'officer', extra: 'officer', belt: 0})));
      mesh(new T.CircleGeometry(11, 20, -Math.PI / 2 - 0.6, 1.2).rotateX(-Math.PI / 2), coneMat, 0, 0.6, 0, g, false);
      scene.add(g); return {g, cx: start[0] + vx * f, cz: start[1] + vz * f, ph: k * 2.1, x: 0, z: 0};
    });
    const end = ok => { scene.remove(chest); guards.forEach(g => scene.remove(g.g)); objective(); done(ok); };
    $('objT').textContent = "Sneak to Shokan's diary. Stay out of the red light!";
    mg = {type: 'stealth', win: () => end(true), gate: () => ({x: C[0], z: C[1]}),
      update(dt, t) {
        for (const g of guards) {
          const k = Math.sin(t * 0.45 + g.ph), dir = Math.cos(t * 0.45 + g.ph) >= 0 ? 1 : -1;
          g.x = g.cx + px * k * 14; g.z = g.cz + pz * k * 14;
          const yaw = Math.atan2(px * dir, pz * dir);
          g.g.position.set(g.x, height(g.x, g.z), g.z); g.g.rotation.y = yaw; animate(g.g.children[0], 0.6, t);
          const dx = S.x - g.x, dz = S.z - g.z, d = Math.hypot(dx, dz);
          if (d < 11 && (dx * Math.sin(yaw) + dz * Math.cos(yaw)) / (d || 1) > Math.cos(0.6)) {
            [S.x, S.z] = start; sfx('hurt'); toast('A sentry spotted you! Try again, quietly.');
            $('hurt').classList.remove('show'); void $('hurt').offsetWidth; $('hurt').classList.add('show');
          }
        }
        if (Math.hypot(C[0] - S.x, C[1] - S.z) < 2.5) { sfx('pick'); end(true); }
      }};
  }
};
// sabre fights: foes chase the player, a left click (or Space) swings at the nearest one in reach (the bigger the foe, the longer the reach)
const ouch = () => { sfx('hurt'); $('hurt').classList.remove('show'); void $('hurt').offsetWidth; $('hurt').classList.add('show'); };
const riders = n => Array.from({length: n}, (_, i) => {
  const a = i / n * 6.283, r = 45 + Math.random() * 20;
  return {x: S.x + Math.cos(a) * r, z: S.z + Math.sin(a) * r, hp: 2, speed: 11, wait: i < 4 ? 0 : 5 + (i - 4) * 2.5, g: rider()};
});
const AKYN = {coat: 0, robe: 1, trim: 0, pants: 0, boots: 0, hair: 0, beard: 0, hat: 'skullcap', extra: 'book'};
const FOES = {ink: {look: AKYN, scale: 1.5, hp: 5, speed: 7}, fear: {look: {coat: 0, pants: 0, boots: 0, hair: 0, hat: 'khan'}, scale: 1.8, hp: 6, speed: 8},
  captain: {look: {coat: 0, pants: 0, boots: 0, hair: 0, hat: 'officer', extra: 'officer', belt: 0}, scale: 1.7, hp: 7, speed: 8.5}, akyn: {look: AKYN, scale: 2.6, hp: 12, speed: 8, rage: 1}};
function giant(kind, x, z) {
  const o = FOES[kind], g = shade(person(o.look)); g.scale.setScalar(0.6 * o.scale);
  return {g, x, z, hp: o.hp, speed: o.speed, rage: o.rage, size: (o.scale - 1) * 1.3, wait: 0};
}
let finaleAt = 0; // the finale's phase, kept when the player retries
function dusk(on) { canvas.style.filter = on ? 'brightness(0.5) saturate(0.55) contrast(1.15)' : ''; scene.fog.color.set(on ? 0x3a2458 : HORIZON.getHex()); if (!on) mist(); }
function fight(done, {mounted = false, label, foes}) {
  const total = foes.length; let hp = 5, cd = 0, down = 0, over = false;
  foes.forEach(f => { f.hp0 = f.hp; f.kb = 0; f.dead = 0; f.s = f.g.scale.x; f.size = f.size || 0; f.g.visible = false; });
  const hud = () => $('objT').textContent = (total === 1 ? `${label} ${'█'.repeat(Math.max(0, foes[0].hp))}${'░'.repeat(foes[0].hp0 - Math.max(0, foes[0].hp))}` : `${label} (${down}/${total})`) + ` ${'❤'.repeat(hp)}${'♡'.repeat(5 - hp)}`;
  const end = ok => { over = true; foes.forEach(f => scene.remove(f.g)); mount(false); sabre.visible = false; objective(); done(ok); };
  mount(mounted); sabre.visible = true; hud(); toast(total === 1 ? label + ' attacks! Left click to strike' : 'Left click to swing the sabre!');
  const reach = f => (mounted ? 6 : 3.6) + f.size;
  mg = {type: 'battle', swing: 0, win: () => end(true),
    attack() {
      if (this.swing > 0) return;
      this.swing = 0.45; sfx('swing');
      // turn to the nearest foe in reach, so the swing lands where the player means it
      let best = null, bd = 0;
      for (const f of foes) { const d = Math.hypot(f.x - S.x, f.z - S.z) - reach(f); if (!f.dead && f.wait <= 0 && d < bd) { best = f; bd = d; } }
      // aim assist: a foe in reach and roughly in view gets turned to, so the swing lands where the player means it
      if (best) { const a = Math.atan2(best.x - S.x, best.z - S.z), d = Math.atan2(Math.sin(a - S.yaw), Math.cos(a - S.yaw)); if (Math.abs(d) < 1) S.yaw = a; }
      const fx = Math.sin(S.yaw), fz = Math.cos(S.yaw);
      for (const f of foes) {
        const dx = f.x - S.x, dz = f.z - S.z, d = Math.hypot(dx, dz) || 1;
        if (f.dead || f.wait > 0 || d > reach(f) || (dx * fx + dz * fz) / d < 0.2) continue;
        f.hp--; f.kb = 0.35; sfx('hit');
        if (f.hp <= 0) { f.dead = 0.01; down++; if (down === total) setTimeout(() => !over && end(true), 900); }
        hud();
      }
    },
    update(dt, t) {
      cd -= dt; this.swing -= dt;
      player.userData.arms[1].rotation.x = this.swing > 0 ? -2.6 + (0.45 - this.swing) * 6 : -0.6;
      for (const f of foes) {
        if (over) return;
        if (f.dead) { f.dead += dt; f.g.position.y -= dt * 3; f.g.scale.setScalar(f.s * Math.max(0, 1 - f.dead)); continue; }
        if (f.wait > 0) { f.wait -= dt; if (f.wait <= 0 && f.name) toast(f.name + ' rides out!'); continue; }
        f.g.visible = true;
        const dx = S.x - f.x, dz = S.z - f.z, d = Math.hypot(dx, dz) || 1, sp = f.speed * (f.rage && f.hp * 2 < f.hp0 ? 1.6 : 1);
        if (f.kb > 0) { f.kb -= dt; f.x -= dx / d * dt * 30 / (1 + f.size); f.z -= dz / d * dt * 30 / (1 + f.size); }
        else if (d > 2 + f.size) { f.x += dx / d * dt * sp; f.z += dz / d * dt * sp; }
        f.g.position.set(f.x, height(f.x, f.z), f.z); f.g.rotation.y = Math.atan2(dx, dz);
        if (f.g.userData.h) gallop(f.g.userData.h, 1, t); else animate(f.g, 0.7, t);
        if (d < 2.6 + f.size && cd <= 0 && f.kb <= 0) {
          cd = 1.2; hp--; hud(); ouch();
          const x = S.x + dx / d * 4, z = S.z + dz / d * 4; if (!blocked(x, z)) { S.x = x; S.z = z; }
          if (hp <= 0) return end(false);
        }
      }
    }};
}
// Chapter IV: shadows climb onto the cable car on the way up; A / D (or the arrows) strike left and right
const cableDue = tp => tp.cable && tp.to === 'koktobe' && S.stage === 3 && !S.cableWon;
function cableFight() {
  const dir = new T.Vector3(TOP[0] - LX, 0, TOP[1] - LZ).normalize(), rx = -dir.z, rz = dir.x, sh = [];
  let hp = 3, left = 10, next = 0.5;
  const hud = () => $('objT').textContent = `Defend the cable car: ${left} shadows left ${'❤'.repeat(hp)}${'♡'.repeat(3 - hp)}`;
  const clear = () => sh.splice(0).forEach(o => scene.remove(o.g));
  toast('Shadows on the cable! Left / right click (or A / D) to strike left and right'); hud();
  const F = {dir,
    end(ok) { clear(); riding.fight = null; S.cableWon = ok; save(); objective(); toast('The shadows fell off the cable!'); sfx('cheer'); },
    key(code) {
      const s = ['KeyA', 'ArrowLeft'].includes(code) ? -1 : ['KeyD', 'ArrowRight'].includes(code) ? 1 : 0;
      if (!s) return;
      sfx('swing'); const o = sh.find(o => o.s === s && !o.dead && o.d < 5.5);
      if (o) { o.dead = 0.01; sfx('hit'); if (!--left) setTimeout(() => riding && riding.fight === F && F.end(true), 700); hud(); }
    },
    update(dt, t, p) {
      if ((next -= dt) <= 0 && sh.filter(o => !o.dead).length < left) {
        next = 1 + Math.random() * 0.8;
        sh.push({s: Math.random() < 0.5 ? -1 : 1, d: 12, g: shade(person({coat: 0, pants: 0, boots: 0, hair: 0}, true))});
      }
      for (const o of sh) {
        if (o.dead) { o.dead += dt; o.d += dt * 25; o.g.position.y -= dt * 20; if (o.dead > 1) o.g.visible = false; }
        else o.d -= dt * 3.2;
        if (!o.dead) o.g.position.set(p.x + rx * o.s * o.d, p.y - 1.2, p.z + rz * o.s * o.d);
        else o.g.position.set(p.x + rx * o.s * o.d, o.g.position.y, p.z + rz * o.s * o.d);
        o.g.rotation.y = Math.atan2(-rx * o.s, -rz * o.s); animate(o.g, 1, t);
        if (!o.dead && o.d < 1.6) {
          o.dead = 2; o.g.visible = false; ouch(); hp--; hud();
          if (!hp) { clear(); hp = 3; left = 10; hud(); toast('The shadows shook the cabin! Try again.'); }
        }
      }
    }};
  return F;
}
// Between chapters Oblivion sends memory thieves: passers-by turn grey until you catch the thief
const greyMat = std({color: 0x8d8d92});
let thiefT = 40, calm = false;
function thief(dt) {
  if (calm || mg || dlg || riding || !playing || S.stage < 1 || zoneOf(S.x, S.z) !== 'city' || (thiefT -= dt) > 0) return;
  thiefT = 75;
  const a = Math.random() * 6.283; let x = S.x + Math.cos(a) * 22, z = S.z + Math.sin(a) * 22;
  if (blocked(x, z)) { thiefT = 3; return; }
  const g = shade(person({coat: 0, pants: 0, boots: 0, hair: 0, hat: 'ponytail'}, true)), mats = [];
  walkers.filter(w => w.on).sort((p, q) => Math.hypot(p.x - S.x, p.z - S.z) - Math.hypot(q.x - S.x, q.z - S.z)).slice(0, 6)
    .forEach(w => w.g.traverse(m => { if (m.isMesh) { mats.push([m, m.material]); m.material = greyMat; } }));
  let left = 25;
  const end = ok => {
    scene.remove(g); mats.forEach(([m, mt]) => m.material = mt); mg = null; objective();
    if (ok) { S.mem = (S.mem || 0) + 1; save(); sfx('cheer'); toast('Caught! The people remember again.'); } else toast('The thief got away… The people shake off the greyness slowly.');
  };
  toast('A memory thief! People are turning grey. Catch it!'); sfx('boo');
  mg = {type: 'thief', win: () => end(true), gate: () => ({x, z}),
    update(dt, t) {
      left -= dt; $('objT').textContent = `Catch the memory thief! (Shift to run) · ${Math.ceil(left)} s`;
      const dx = x - S.x, dz = z - S.z, d = Math.hypot(dx, dz) || 1;
      if (d < 2.5) return end(true);
      if (left <= 0) return end(false);
      const sp = (d < 30 ? 16 : 6) * dt; // flees faster than you walk, slower than you run
      let nx = x + dx / d * sp, nz = z + dz / d * sp;
      if (blocked(nx, nz)) { nx = x - dz / d * sp; nz = z + dx / d * sp; } // slide sideways along walls
      if (blocked(nx, nz)) { nx = x + dz / d * sp; nz = z - dx / d * sp; }
      if (!blocked(nx, nz)) { x = nx; z = nz; }
      g.position.set(x, height(x, z) + 0.4 + Math.sin(t * 6) * 0.2, z); g.rotation.y = Math.atan2(dx, dz); animate(g, 1.2, t);
    }};
}
// checkpoints to reach in order before time runs out (the rink race, the courier run)
function course(done, type, label, time, pts, make) {
  const cps = pts.map(p => ({x: p[0], z: p[1], ...make(p)}));
  let i = 0, left = time;
  const end = ok => { cps.forEach(c => scene.remove(c.o)); objective(); done(ok); };
  const lit = () => cps[i].mat.color.set(0xfec50c);
  lit(); toast(label + '!');
  mg = {type, win: () => end(true), lose: () => end(false), gate: () => cps[i],
    update(dt, t) {
      left -= dt; $('objT').textContent = `${label} (${i}/${cps.length}) · ${Math.ceil(left)} s`;
      if (type === 'race') for (const c of cps) c.o.rotation.z = Math.sin(t * 2) * 0.1;
      if (Math.hypot(cps[i].x - S.x, cps[i].z - S.z) < 2.6) { sfx('pick'); cps[i].o.visible = false; if (++i === cps.length) return end(true); lit(); }
      if (left <= 0) end(false);
    }};
}
function mount(on) {
  myHorse.visible = sabre.visible = on; seat(player, on);
  if (!on) player.userData.arms[1].rotation.x = 0; // seat() has already reset the elbows
}

// ---------- Sound: a plucked dombra tune and effects, made in the browser ----------
let ac = null, music, fx;
function audioInit() {
  if (ac) return;
  try { ac = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { return; }
  music = ac.createGain(); fx = ac.createGain(); music.connect(ac.destination); fx.connect(ac.destination); setMute();
}
const setMute = () => { if (ac) { music.gain.value = muted ? 0 : 0.14; fx.gain.value = muted ? 0 : 0.4; } };
const bufs = {};
function pluckBuf(f) { // Karplus-Strong string
  if (bufs[f]) return bufs[f];
  const sr = ac.sampleRate, n = Math.round(sr / f), len = sr * 1.5, b = ac.createBuffer(1, len, sr), d = b.getChannelData(0), ring = new Float32Array(n);
  for (let i = 0; i < n; i++) ring[i] = Math.random() * 2 - 1;
  for (let i = 0; i < len; i++) { const j = i % n; d[i] = ring[j]; ring[j] = (ring[j] + ring[(j + 1) % n]) * 0.497; }
  return bufs[f] = b;
}
function play(buf, when, vol, out, rate = 1) { const s = ac.createBufferSource(), g = ac.createGain(); s.buffer = buf; s.playbackRate.value = rate; g.gain.value = vol; s.connect(g).connect(out); s.start(when); return g; }
const noise = () => bufs.noise || (bufs.noise = (() => { const b = ac.createBuffer(1, ac.sampleRate, ac.sampleRate), d = b.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; return b; })());
function sfx(k) {
  if (!ac) return;
  const t = ac.currentTime;
  if (k === 'pick') { play(pluckBuf(880), t, 0.6, fx); play(pluckBuf(1318.5), t + 0.09, 0.6, fx); }
  if (k === 'chapter') [293.7, 392, 440, 587.3].forEach((f, i) => play(pluckBuf(f), t + i * 0.14, 0.7, fx));
  if (k === 'swing') play(noise(), t, 0.25, fx, 2.5).gain.linearRampToValueAtTime(0, t + 0.18);
  if (k === 'hit' || k === 'hurt') { const g = play(noise(), t, 0.7, fx, k === 'hit' ? 0.4 : 0.25); g.gain.linearRampToValueAtTime(0, t + 0.25); play(pluckBuf(k === 'hit' ? 110 : 73.4), t, 0.9, fx); }
  if (k === 'cheer' || k === 'boo') { const g = play(noise(), t, 0, fx, k === 'cheer' ? 0.9 : 0.2); g.gain.linearRampToValueAtTime(k === 'cheer' ? 0.35 : 0.2, t + 0.3); g.gain.linearRampToValueAtTime(0, t + 1.2); }
}
// the tune: a bass string and a melody in 6/8, faster in battle
const MEL = [0, 2, 3, 2, 1, 0, 2, 3, 4, 3, 2, 1, 4, 5, 4, 3, 2, 3, 2, 1, 0, 1, 2, 0, 3, 4, 5, 4, 3, 2, 1, 2, 3, 2, 1, 0];
const NOTES = [293.7, 349.2, 392, 440, 523.3, 587.3];
let beat = 0, nextT = 0;
function tune() {
  if (!ac || !playing) return;
  if (nextT < ac.currentTime) nextT = ac.currentTime + 0.05;
  while (nextT < ac.currentTime + 0.3) {
    const step = beat % 6;
    if (step === 0 || step === 3) play(pluckBuf(step ? 110 : 146.8), nextT, 0.55, music);
    if (step !== 1 && step !== 4) play(pluckBuf(NOTES[MEL[beat % MEL.length]]), nextT, step % 3 ? 0.3 : 0.45, music);
    nextT += mg && mg.type === 'battle' ? 0.12 : 0.2; beat++;
  }
}
// Oblivion's grey mist, thinner with every chapter
const MIST = new T.Color(0x9b9ea6);
function mist(clear) {
  const f = clear ? 0 : Math.max(0, 1 - S.stage / STAGES.length) * 0.85;
  scene.fog.color.copy(HORIZON).lerp(MIST, f);
  scene.fog.near = 300 - 220 * f; scene.fog.far = 1600 - 1150 * f;
}

// ---------- Input ----------
const keys = new Set();
let playing = false, near = null, drag = null;
addEventListener('keydown', e => {
  if (!playing) return;
  if (['Space', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.code)) e.preventDefault();
  if (dlg) {
    if (e.code === 'KeyM') { muted = !muted; setMute(); voice.pause(); return toast(muted ? 'Sound off' : 'Sound on'); }
    if (dlg.q && /^Digit[1-3]$/.test(e.code)) $('ch').querySelectorAll('button')[+e.code[5] - 1]?.click();
    else if (!dlg.q && ['Space', 'Enter', 'KeyE'].includes(e.code) && !e.repeat) { e.preventDefault(); advance(); }
    return;
  }
  if (riding) { if (riding.fight) riding.fight.key(e.code); else if (e.code === 'Space') riding.u = cableDue(riding.tp) ? Math.max(riding.u, 0.45) : 1; return; }
  if (e.code === 'Space' && mg && mg.attack) return mg.attack();
  if (e.code === 'KeyE' && near && !mg) return near.tp ? travel(near.tp) : talk(near.id);
  if (e.code === 'KeyM') { muted = !muted; setMute(); if (muted) voice.pause(); return toast(muted ? 'Sound off' : 'Sound on'); }
  keys.add(e.code);
});
addEventListener('keyup', e => keys.delete(e.code));
addEventListener('blur', () => keys.clear());
$('nx').onclick = advance;
canvas.tabIndex = 0;
const look = (dx, dy, k) => { S.yaw -= dx * k; pitch = Math.max(-1.1, Math.min(1.1, pitch - dy * k)); };
canvas.oncontextmenu = e => e.preventDefault(); // the right button strikes on the cable car
canvas.onpointerdown = e => {
  if (playing && !dlg && riding && riding.fight) riding.fight.key(e.button === 2 ? 'KeyD' : 'KeyA');
  else if (playing && !dlg && e.button === 0 && mg && mg.attack) mg.attack(); // left click: swing the sabre
  if (playing && !dlg && document.pointerLockElement !== canvas) canvas.requestPointerLock?.()?.catch?.(() => {});
  drag = [e.clientX, e.clientY]; try { canvas.setPointerCapture(e.pointerId); } catch (err) {} // fails once the pointer is locked canvas.style.cursor = 'grabbing';
};
canvas.onpointermove = e => {
  if (document.pointerLockElement === canvas) look(e.movementX, e.movementY, 0.0025);
  else if (drag) { look(e.clientX - drag[0], e.clientY - drag[1], 0.006); drag = [e.clientX, e.clientY]; }
};
canvas.onpointerup = () => { drag = null; canvas.style.cursor = 'grab'; };

// ---------- Loop ----------
const k = (...c) => c.some(x => keys.has(x)) ? 1 : 0;
let last = performance.now(), saveT = 0, moving = 0, bob = 0;
function update(dt, t) {
  if (playing && !dlg && !riding) S.yaw -= (k('ArrowRight') - k('ArrowLeft')) * 2.2 * dt; // arrows turn, for a touchpad
  const fx = Math.sin(S.yaw), fz = Math.cos(S.yaw);
  if (playing && !dlg && !riding) {
    const f = k('KeyW', 'ArrowUp') - k('KeyS', 'ArrowDown'), r = k('KeyD') - k('KeyA');
    let mx = fx * f - fz * r, mz = fz * f + fx * r;
    const len = Math.hypot(mx, mz);
    if (len) {
      const run = keys.has('ShiftLeft') || keys.has('ShiftRight');
      const sp = (myHorse.visible ? (run ? 34 : 24) : mg && mg.type === 'race' ? 18 : run ? 28 : 12) * dt / len;
      const x = S.x + mx * sp, z = S.z + mz * sp, med = zoneOf(S.x, S.z) === 'medeu';
      const ok = (x, z) => !blocked(x, z) && (med ? Math.hypot(x - MED.x, z - MED.z) < 220 : x > G0 + 40 && x < G1 - 40 && z > H0 + 40 && z < H1 - 40);
      if (ok(x, z)) { S.x = x; S.z = z; } else if (ok(x, S.z)) S.x = x; else if (ok(S.x, z)) S.z = z; // slide along walls
    }
    moving = len ? 1 : 0;
  }
  if (!riding) player.rotation.y = S.yaw;
  traffic(dt, t); thief(dt);
  if (myHorse.visible) gallop(myHorse, moving, t); else animate(player, playing && !dlg ? moving : 0, t);
  if (mg && mg.update) mg.update(dt, t); // after the walk cycle, so a sabre swing can pose the arm
  if (mg && mg.type === 'aitys') { mg.left -= dt; $('tbarV').style.width = Math.max(0, mg.left / 20 * 100) + '%'; if (mg.left <= 0) mg.pick(-1); }
  const py = height(S.x, S.z);
  player.position.set(S.x, py + (myHorse.visible ? RIDE_Y : 0), S.z);
  myHorse.position.set(S.x, py, S.z); myHorse.rotation.y = player.rotation.y;
  const sp = dlg && (NPC[speaker] || (speaker === 'shadow' && SH.g.visible && SH));
  if (riding) { // ride shot: circle the cable car, or follow the bus
    const tp = riding.tp;
    if (cableDue(tp) && riding.u >= 0.45 && !riding.fight) riding.fight = cableFight();
    if (!riding.fight) riding.u += dt / tp.dur;
    if (tp.cable) {
      const p = tp.cable(Math.min(riding.u, 1)), a = 0.6 + riding.u * 1.8, F = riding.fight;
      cabin.position.set(p.x, p.y, p.z); player.position.set(p.x, p.y - 1.35, p.z);
      if (F) { F.update(dt, t, p); camera.position.set(p.x - F.dir.x * 15, p.y + 4, p.z - F.dir.z * 15); camera.lookAt(p.x, p.y - 1, p.z); }
      else { camera.position.set(p.x + Math.cos(a) * 16, p.y + 5, p.z + Math.sin(a) * 16); camera.lookAt(p.x, p.y - 2, p.z); }
    } else {
      const u = tp.bus(Math.min(riding.u, 1)), r = routeAt(u), l = Math.hypot(r.dx, r.dz), s = tp.bus(1) ? 1 : -1, vx = r.dx / l * s, vz = r.dz / l * s;
      bus.position.set(r.x, 0, r.z); bus.rotation.y = Math.atan2(vx, vz);
      camera.position.set(r.x - vx * 20 + vz * 6, 10, r.z - vz * 20 - vx * 6); camera.lookAt(r.x + vx * 8, 2, r.z + vz * 8);
    }
    if (riding.u >= 1) arrive();
  } else if (sp) { // conversation shot: both characters from the side
    const vx = sp.x - S.x, vz = sp.z - S.z, l = Math.hypot(vx, vz) || 1, mx = (S.x + sp.x) / 2, mz = (S.z + sp.z) / 2;
    const my = (py + height(sp.x, sp.z)) / 2;
    camera.position.set(mx - vz / l * 6 - vx / l * 1.3, my + 2.3, mz + vx / l * 6 - vz / l * 1.3);
    camera.lookAt(mx, my + 1.6, mz);
  } else {
    // first person: eyes at head height (higher in the saddle), a small bob while walking
    bob += dt * moving * (myHorse.visible ? 11 : keys.has('ShiftLeft') || keys.has('ShiftRight') ? 14 : 9);
    const ey = py + (myHorse.visible ? 2.85 : 2.0) + Math.sin(bob) * (myHorse.visible ? 0.12 : 0.05), cp = Math.cos(pitch);
    camera.position.set(S.x + fx * 0.15, ey, S.z + fz * 0.15);
    camera.lookAt(S.x + fx * (0.15 + 10 * cp), ey + 10 * Math.sin(pitch), S.z + fz * (0.15 + 10 * cp));
  }
  const fp = !riding && !sp;
  player.visible = !fp && !(riding && riding.tp.bus);
  const fov = fp ? 72 : 55; if (camera.fov !== fov) { camera.fov = fov; camera.updateProjectionMatrix(); }
  hand.visible = fp && sabre.visible;
  const sw = mg && mg.swing > 0 ? 1 - mg.swing / 0.45 : -1; // a slash from up-right to down-left
  hand.rotation.set(sw < 0 ? 0.35 : 1.1 - sw * 2, sw < 0 ? 0 : 0.7 - sw * 1.4, 0);
  sun.position.set(S.x + SUN.x * 150, py + SUN.y * 150, S.z + SUN.z * 150); sun.target.position.set(S.x, py, S.z);

  near = null;
  for (const n of Object.values(NPC)) {
    const d = Math.hypot(n.x - S.x, n.z - S.z);
    if (d < 12) n.g.rotation.y = Math.atan2(S.x - n.x, S.z - n.z);
    animate(n.g, 0, t, dlg && speaker === n.id); n.tag.visible = !dlg && !mg;
    if (d < 3.5 && (!near || d < near.d)) near = {id: n.id, d};
  }
  for (const tp of TRAVEL) { const d = Math.hypot(tp.x - S.x, tp.z - S.z); if (d < 5 && (!near || d < near.d)) near = {tp, d}; }
  if (SH.g.visible && !(mg && mg.type === 'battle')) animate(SH.g, 0, t, speaker === 'shadow' && $('who').textContent === SHADOW_NAME);
  $('prompt').hidden = !(playing && near && !dlg && !riding && !mg);
  if (near) $('pn').textContent = near.tp ? near.tp.name : 'talk to ' + NPC[near.id].name;
  const ct = (t * 0.04) % 1; if (!(riding && riding.tp.cable)) cabin.position.set(LX + (TOP[0] - LX) * ct, lowY + (topY - lowY) * ct + 7.5, LZ + (TOP[1] - LZ) * ct);

  for (const i of items) {
    i.m.rotation.y += dt * 2; i.m.position.y = 1.5 + Math.sin(t * 3) * 0.3;
    if (playing && Math.hypot(i.x - S.x, i.z - S.z) < 2.2) {
      scene.remove(i.g); items = items.filter(o => o !== i); S.got.push(i.k);
      const st = STAGES[S.stage], n = st.task.items.length;
      if (S.got.length >= n) { S.phase = 'return'; toast(`Found ${i.name}! Return to ${NPC[st.npc].name}.`); }
      else toast(`Found ${i.name}! (${S.got.length}/${n})`);
      objective(); save();
    }
  }

  const tg = guide(), ty2 = height(tg.x, tg.z);
  beam.position.set(tg.x, ty2 + 60, tg.z); beam.visible = !dlg && !(mg && mg.type === 'battle');
  const isNpc = Object.values(NPC).includes(tg);
  marker.visible = isNpc && !dlg && !mg;
  if (isNpc) { marker.position.set(tg.x, ty2 + 4 + Math.sin(t * 3) * 0.3, tg.z); marker.rotation.y += dt * 2; }
  const dx = tg.x - S.x, dz = tg.z - S.z;
  $('arrow').style.transform = `rotate(${Math.atan2(dx * -fz + dz * fx, dx * fx + dz * fz)}rad)`;
  $('dist').textContent = Math.round(Math.hypot(dx, dz) * 2) + ' m';

  if (playing && (saveT += dt) > 2) { saveT = 0; save(); }
}
function loop(now) {
  requestAnimationFrame(loop);
  const dt = Math.min((now - last) / 1000, 0.05); last = now;
  update(dt, now / 1000); tune();
  renderer.render(scene, camera);
}

// ---------- Boot ----------
function begin(s) {
  S = s; $('menu').hidden = true; $('end').hidden = true; playing = true; spawn(); objective(); save(); canvas.focus(); audioInit();
  if (S.intro) return card(STAGES[S.stage].title);
  S.intro = true; speaker = 'narrator';
  say(NARRATOR, PROLOGUE, () => card(STAGES[0].title));
}
function boot(d) {
  let saved = d && d.S;
  if (!valid(saved)) try { saved = JSON.parse(localStorage.getItem(KEY)); } catch (e) { saved = null; }
  if (valid(saved)) { S = saved; $('go').textContent = 'Continue'; $('fresh').hidden = S.stage === 0 && S.phase === 'meet'; }
  objective();
  $('go').onclick = () => begin(S);
  $('fresh').onclick = () => begin(fresh());
  $('again').onclick = () => begin(fresh());
  window.claude?.hot?.snapshot?.(() => ({S, playing}));
  if (d && d.S && valid(d.S) && d.playing) begin(S);
  requestAnimationFrame(loop);
}
window.claude?.hot?.ready ? window.claude.hot.ready(boot) : boot(window.claude?.hot?.data ?? {});
window.__quest = {get S() { return S; }, warp: (x, z) => { S.x = x; S.z = z; }, talk: id => talk(id), npc: id => [NPC[id].x, NPC[id].z], items: () => items.map(i => [i.x, i.z]), travel: TRAVEL, zone: () => zoneOf(S.x, S.z), solid,
  mg: () => mg && mg.type, traffic: () => [cars.filter(a => a.on).length, walkers.filter(a => a.on).length, LANES[0].length, LANES[1].length, cars[0]], win: () => riding && riding.fight ? riding.fight.end(true) : mg && mg.win(), riding: () => !!riding, calm: () => { calm = true; }, thief: () => { calm = false; thiefT = 0; }, face: () => { const g = guide(); S.yaw = Math.atan2(g.x - S.x, g.z - S.z); }}; // used by the self-check script
}
