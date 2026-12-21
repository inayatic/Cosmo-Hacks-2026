{
const T = THREE, $ = id => document.getElementById(id);

// ---------- Story: edit this part to change characters, tasks and places ----------
const NPC = {
  abai:    {name: 'Abai Kunanbaiuly',    voice: 'pqHfZKP75CvOlQylNhV4', x: 10,  z: -80, look: {coat: 0x2f3a56, trim: 0xc9a227, robe: 1, pants: 0x2a2a2a, boots: 0x3a2616, hair: 0x2a2a2a, beard: 0x3a3a3a, hat: 'skullcap', extra: 'book'}, where: 'on the Arbat (Zhibek Zholy street)'},
  momysh:  {name: 'Bauyrzhan Momyshuly', voice: 'pNInz6obpgDQGcFmaJgB', x: 70,  z: -51, look: {coat: 0x7d7f4e, pants: 0x6b6d42, boots: 0x1a1a1a, hair: 0x1f1a17, belt: 0x4a3020, hat: 'officer', extra: 'officer'}, where: 'in Panfilov Park, by the wooden cathedral'},
  abylai:  {name: 'Abylai Khan',         voice: 'nPczCjzI2devNBz1zQrb', x: -20, z: 26,  look: {coat: 0x8a1c2b, trim: 0xe6b422, robe: 1, pants: 0x3a2616, boots: 0x2a1a10, hair: 0x1a1a1a, beard: 0x222222, hat: 'khan', extra: 'sword'}, where: 'on Republic Square, by the Independence Monument'},
  shokan:  {name: 'Shokan Valikhanov',   voice: 'JBFqnCBsd6RMkjVDRZzb', x: 76,  z: 64,  look: {coat: 0x1f2a44, trim: 0xe6b422, pants: 0x1f2a44, boots: 0x111111, hair: 0x1a1410, mustache: 1, extra: 'uniform'}, where: 'on top of Kok-Tobe hill'},
  aruzhan: {name: 'Aruzhan',             voice: 'cgSgspJ2msm6clMCkdW9', x: 40,  z: 134, look: {coat: 0xd8342c, pants: 0x2b2b44, boots: 0xffffff, hair: 0x2b1d14, hat: 'ponytail', extra: 'skater'}, where: 'at the Medeu ice rink in the mountains'}
};
const STAGES = [
  {npc: 'abai',
   talk: ["Greetings, traveller! I am Abai Kunanbaiuly, a poet and thinker of the Kazakh steppe. I lived from 1845 to 1904.",
          "I wrote the 'Book of Words', short reflections on knowledge, hard work and honesty. I also translated Pushkin and Krylov into Kazakh.",
          "You are standing on Zhibek Zholy, which means 'Silk Road'. Locals call this walking street the Almaty Arbat.",
          "Alas, the wind has carried away three pages of my writing. Will you find them and bring them back?"],
   task: {label: "Find Abai's lost pages", items: [['page', 45, -80, 'a page'], ['page', 20, -45, 'a page'], ['page', -70, -60, 'a page']]},
   done: ["You found them all! Thank you, my friend. Learning is a road that never ends.",
          "Now go east to the green park with the colourful wooden cathedral. A brave commander, Bauyrzhan Momyshuly, is waiting for you there."]},
  {npc: 'momysh',
   talk: ["Hello, soldier! I am Bauyrzhan Momyshuly, an officer of the Panfilov Division.",
          "This park is named after the 28 Panfilov Guardsmen. In 1941 our division was formed right here, in Alma-Ata, and sent to defend Moscow.",
          "The cathedral behind me is the Ascension Cathedral. It is built of wood and survived the great earthquake of 1911.",
          "A good soldier remembers history. Answer my three questions!"],
   quiz: [["Where was the Panfilov Division formed in 1941?", ['Alma-Ata', 'Tashkent', 'Omsk'], 0],
          ["Which city did the division defend in the autumn of 1941?", ['Leningrad', 'Moscow', 'Kyiv'], 1],
          ["What is the Ascension Cathedral built from?", ['Stone', 'Brick', 'Wood'], 2]],
   done: ["Excellent! You remember well.",
          "Now head south-west to Republic Square, where the tall Independence Monument stands. Abylai Khan has a task for you."]},
  {npc: 'abylai',
   talk: ["Welcome! I am Abylai Khan. I lived from 1711 to 1781, and in 1771 I was proclaimed khan of the Kazakhs.",
          "Look up! This is the Independence Monument. It was built after Kazakhstan became independent in 1991.",
          "At its top stands the Golden Man: the gold-covered outfit of a Saka warrior, found in the Issyk burial mound near Almaty in 1969.",
          "Three golden pieces have been scattered around the city: a helmet, a belt and a breastplate. Bring them to me!"],
   task: {label: 'Collect the golden pieces', items: [['gold', -20, 5, 'the golden helmet'], ['gold', -70, 30, 'the golden belt'], ['gold', 20, 60, 'the golden breastplate']]},
   done: ["The golden treasure is complete! Thank you, brave one.",
          "Your next stop is Kok-Tobe, the hill with the TV tower to the south-east. Climb to the top: Shokan Valikhanov is waiting."]},
  {npc: 'shokan',
   talk: ["Ah, a fellow traveller! I am Shokan Valikhanov, a scholar and explorer. I lived from 1835 to 1865.",
          "The city below was founded in 1854 as the fort of Verny. In 1858 I set off from here on a secret journey to Kashgar, dressed as a merchant.",
          "But I have lost my map and my compass! One is somewhere on the western avenue, the other on the eastern one. Please bring them back."],
   task: {label: 'Find the map and the compass', items: [['map', -70, -20, 'the map'], ['compass', 120, 20, 'the compass']]},
   done: ["Wonderful! Now I can travel again.",
          "Your last stop is high in the mountains: the Medeu ice rink. Follow the road south and climb up!"]},
  {npc: 'aruzhan',
   talk: ["Welcome to Medeu! I'm Aruzhan, and I skate here every day.",
          "This rink lies about 1,700 metres above sea level, in the mountains above Almaty.",
          "You met Abai, Bauyrzhan Momyshuly, Abylai Khan and Shokan Valikhanov. Now you know Almaty's story. Well done, explorer!"]}
];
const IDLE = {past: 'Thank you again, friend! Good luck on your journey.', future: 'Not yet, traveller. Someone else is waiting for you first. Follow the golden arrow!'};
const quizLine = (i, n, q) => `Question ${i + 1} of ${n}: ${q}`;
// Voice files are named audio/<npc>-<hash of line>.mp3; tools/voice.js generates them from the lists above.
const hash = s => { let h = 5381; for (const c of s) h = (Math.imul(h, 33) ^ c.charCodeAt(0)) >>> 0; return h.toString(36); };

// ---------- Scene ----------
let seed = 7;
const rnd = () => { seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const smooth = (a, b, x) => { const t = Math.min(Math.max((x - a) / (b - a), 0), 1); return t * t * (3 - 2 * t); };
const HILL = {x: 80, z: 70};
// North is -z; the mountains (and Medeu) are south, like in real Almaty.
const height = (x, z) => 10 * smooth(100, 140, z) + 18 * Math.exp(-(((x - HILL.x) ** 2) + ((z - HILL.z) ** 2)) / 338);

const canvas = $('c');
const renderer = new T.WebGLRenderer({canvas, antialias: true});
renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = T.PCFSoftShadowMap;
const scene = new T.Scene();
scene.background = new T.Color(0x9fd8ef);
scene.fog = new T.Fog(0x9fd8ef, 160, 520);
const camera = new T.PerspectiveCamera(55, 1, 0.5, 900);
scene.add(new T.HemisphereLight(0xffffff, 0x6b8f5a, 0.75));
const sun = new T.DirectionalLight(0xfff2d6, 0.85);
sun.castShadow = true;
sun.shadow.mapSize.set(2048, 2048);
Object.assign(sun.shadow.camera, {left: -70, right: 70, top: 70, bottom: -70, near: 1, far: 300});
scene.add(sun, sun.target);
const resize = () => { renderer.setSize(innerWidth, innerHeight, false); camera.aspect = innerWidth / innerHeight; camera.updateProjectionMatrix(); };
addEventListener('resize', resize); resize();

const mats = {};
const M = c => mats[c] || (mats[c] = new T.MeshLambertMaterial({color: c}));
function mesh(geo, c, x, y, z, p = scene, shadow = true) {
  const m = new T.Mesh(geo, M(c)); m.position.set(x, y, z);
  m.castShadow = m.receiveShadow = shadow; p.add(m); return m;
}
const box = (w, h, d, c, x, y, z, p) => mesh(new T.BoxGeometry(w, h, d), c, x, y, z, p);
const colliders = [];
const block = (x, z, hw, hd) => colliders.push({x, z, hw, hd});

// ground
const gg = new T.PlaneGeometry(380, 380, 150, 150); gg.rotateX(-Math.PI / 2);
const gp = gg.attributes.position;
for (let i = 0; i < gp.count; i++) gp.setY(i, height(gp.getX(i) + 20, gp.getZ(i) + 30));
gg.computeVertexNormals();
const ground = mesh(gg, 0x93c46e, 20, 0, 30); ground.castShadow = false;

// roads
const RZ = [-105, -45, 5], RX = [-70, 20, 120], ROAD = 0x5a5a66;
RZ.forEach(z => box(330, 0.1, 10, ROAD, 20, 0.06, z));
RX.forEach(x => box(10, 0.1, 240, ROAD, x, 0.07, -25));
{ // road climbing to Medeu: a strip that follows the terrain
  const n = 30, pos = [], idx = [], ax = 20, az = 95, bx = 40, bz = 138, L = Math.hypot(bx - ax, bz - az), px = (bz - az) / L * 4, pz = -(bx - ax) / L * 4;
  for (let i = 0; i <= n; i++) {
    const t = i / n, x = ax + (bx - ax) * t, z = az + (bz - az) * t;
    for (const s of [-1, 1]) pos.push(x + s * px, height(x + s * px, z + s * pz) + 0.12, z + s * pz);
    if (i) idx.push(2 * i - 2, 2 * i - 1, 2 * i, 2 * i - 1, 2 * i + 1, 2 * i);
  }
  const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals();
  const m = mesh(g, ROAD, 0, 0, 0); m.material = new T.MeshLambertMaterial({color: ROAD, side: T.DoubleSide});
}

// Arbat: paved walking street with lamps and kiosks
box(100, 0.12, 22, 0xc9a27e, 0, 0.08, -80);
const lampGeo = new T.SphereGeometry(0.6, 8, 6);
for (let x = -45; x <= 45; x += 15) for (const z of [-90, -70]) { box(0.3, 5, 0.3, 0x333333, x, 2.5, z); mesh(lampGeo, 0xfff3c4, x, 5.2, z); }
[[-30, -88, 0xe85d4a], [25, -72, 0x2f8f5b], [-10, -72, 0x00afca]].forEach(([x, z, c]) => { box(4, 3, 3, c, x, 1.5, z); block(x, z, 2, 1.5); });

// city blocks
function busy(x, z, r) {
  if (RZ.some(q => Math.abs(z - q) < r + 7) || RX.some(q => Math.abs(x - q) < r + 7 && z < 100)) return true;
  if (Math.abs(x) < 55 + r && Math.abs(z + 80) < 12 + r) return true;
  return [[70, -70, 34], [-20, 40, 30], [HILL.x, HILL.z, 42], [40, 150, 40]].some(([a, b, c]) => Math.hypot(x - a, z - b) < c + r) || height(x, z) > 0.5;
}
const BC = [0xeadfcb, 0xd9c3a5, 0xc4d4dc, 0xf3e9d8, 0xcdbfae, 0xe2cfc0];
for (let x = -140; x <= 180; x += 24) for (let z = -140; z <= 95; z += 24) {
  const w = 8 + rnd() * 8, d = 8 + rnd() * 8, h = 6 + rnd() * 24, cx = x + rnd() * 6 - 3, cz = z + rnd() * 6 - 3, c = BC[(rnd() * BC.length) | 0];
  if (busy(cx, cz, Math.max(w, d) / 2)) continue;
  box(w, h, d, c, cx, h / 2, cz); box(w + 0.4, 0.6, d + 0.4, 0x8a8f99, cx, h + 0.3, cz);
  block(cx, cz, w / 2, d / 2);
}

// Panfilov Park and the wooden Ascension Cathedral
const trunk = new T.BoxGeometry(0.6, 3, 0.6), crown = new T.ConeGeometry(2.2, 5, 7);
for (let i = 0; i < 70; i++) {
  const a = rnd() * 6.283, r = 16 + rnd() * 18, x = 70 + Math.cos(a) * r, z = -70 + Math.sin(a) * r;
  if (Math.abs(z + 45) < 7 || Math.abs(x - 70) < 6) continue;
  mesh(trunk, 0x7a5230, x, 1.5, z); mesh(crown, 0x3f8f4a, x, 5, z);
}
const cat = new T.Group(); cat.position.set(70, 0, -70); scene.add(cat);
const dome = (x, y, z, r, c) => { const m = mesh(new T.SphereGeometry(r, 14, 10), c, x, y, z, cat); m.scale.y = 1.35; box(0.15, 1.6, 0.15, 0xe6b422, x, y + r * 1.35 + 0.6, z, cat); };
box(14, 10, 20, 0xf6d7b0, 0, 5, 0, cat); box(15, 1, 21, 0xffffff, 0, 10.5, 0, cat);
box(6, 8, 6, 0xf6d7b0, 0, 15, 0, cat); dome(0, 20.5, 0, 3.2, 0x4fa3c7);
[[5, 7, 0x2f8f5b], [-5, 7, 0xe6b422], [5, -7, 0xe6b422], [-5, -7, 0x2f8f5b]].forEach(([x, z, c]) => { box(2.4, 2.5, 2.4, 0xf6d7b0, x, 12.2, z, cat); dome(x, 14.2, z, 1.5, c); });
box(5, 18, 5, 0xf6d7b0, 0, 9, 12, cat); dome(0, 19.6, 12, 2, 0x4fa3c7);
block(70, -67.5, 7.5, 13);

// Republic Square and the Independence Monument
mesh(new T.CylinderGeometry(28, 28, 0.2, 40), 0xd8d2c4, -20, 0.1, 40);
box(10, 1.5, 10, 0xbdb6a6, -20, 0.75, 40); box(6, 2, 6, 0xbdb6a6, -20, 2.5, 40);
box(3, 26, 3, 0xf4f1e8, -20, 16.5, 40);
const GOLD = 0xe6b422;
box(3.4, 1.2, 1.2, GOLD, -20, 30.1, 40);
mesh(new T.CylinderGeometry(0.45, 0.6, 2, 10), GOLD, -20, 31.7, 40);
mesh(new T.SphereGeometry(0.45, 10, 8), GOLD, -20, 33.1, 40);
mesh(new T.ConeGeometry(0.45, 1, 10), GOLD, -20, 33.9, 40);
for (const s of [-1, 1]) { const w = box(0.2, 1.8, 0.9, GOLD, -20 + s * 1.2, 31.6, 39.6); w.rotation.z = -s * 0.6; }
block(-20, 40, 5, 5);

// Kok-Tobe TV tower
const ty = height(84, 72);
for (let i = 0; i < 6; i++) mesh(new T.CylinderGeometry(0.9 - i * 0.1, 1 - i * 0.1, 7, 10), i % 2 ? 0xffffff : 0xd8342c, 84, ty + 3.5 + i * 7, 72);
mesh(new T.CylinderGeometry(2.2, 2.2, 2.5, 14), 0xdddddd, 84, ty + 30, 72);
block(84, 72, 1.5, 1.5);

// Medeu ice rink
box(44, 0.3, 26, 0xe4f6ff, 40, 10.05, 150);
box(44, 6, 5, 0x9aa8b8, 40, 13, 167); block(40, 167, 22, 2.5);
for (const s of [-1, 1]) { box(5, 5, 26, 0x9aa8b8, 40 + s * 25, 12.5, 150); block(40 + s * 25, 150, 2.5, 13); }

// mountains to the south
for (let i = 0; i < 16; i++) {
  const x = -170 + i * 24 + rnd() * 10, z = 205 + rnd() * 50, h = 60 + rnd() * 70, r = 35 + rnd() * 20;
  mesh(new T.ConeGeometry(r, h, 8), 0x7b8b9b, x, 10 + h / 2, z, scene, false);
  mesh(new T.ConeGeometry(r * 0.34, h * 0.32, 8), 0xffffff, x, 10 + h - h * 0.16 + 0.3, z, scene, false);
}

// ---------- People ----------
// Characters are built from simple shapes; `look` (in NPC above) picks clothes, hair and props.
const SKIN = 0xd9a77c;
function person(o) {
  const g = new T.Group();
  const cyl = (rt, rb, h, c, x, y, z, p = g) => mesh(new T.CylinderGeometry(rt, rb, h, 12), c, x, y, z, p);
  const sph = (r, c, x, y, z, p = g) => mesh(new T.SphereGeometry(r, 14, 10), c, x, y, z, p);
  const cap = (r, c, x, y, z, p) => mesh(new T.SphereGeometry(r, 14, 8, 0, 6.283, 0, Math.PI / 2), c, x, y, z, p);
  const pivot = (x, y, p = g) => { const q = new T.Group(); q.position.set(x, y, 0); p.add(q); return q; };
  const legs = [-0.25, 0.25].map(x => {
    const l = pivot(x, 1.55); cyl(0.2, 0.17, 1.4, o.pants, 0, -0.7, 0, l); box(0.34, 0.25, 0.55, o.boots, 0, -1.43, 0.08, l);
    if (o.extra === 'skater') box(0.06, 0.08, 0.7, 0xb8c2cc, 0, -1.6, 0.08, l);
    return l;
  });
  if (o.robe) { cyl(0.52, 0.85, 2, o.coat, 0, 1.75, 0); box(0.14, 2, 0.06, o.trim, 0, 1.75, 0.68).rotation.x = -0.16; cyl(0.66, 0.66, 0.16, 0xe6b422, 0, 2, 0); }
  else { cyl(0.52, 0.58, 1.3, o.coat, 0, 2.15, 0); cyl(0.6, 0.6, 0.14, o.belt || 0x2a2a2a, 0, 1.62, 0); }
  sph(0.53, o.coat, 0, 2.72, 0).scale.y = 0.55;
  const arms = [-1, 1].map(s => {
    const a = pivot(s * 0.66, 2.72); a.rotation.z = s * 0.1;
    cyl(0.17, 0.15, 1.15, o.coat, 0, -0.55, 0, a); sph(0.15, SKIN, 0, -1.18, 0, a);
    if (o.trim) cyl(0.16, 0.16, 0.1, o.trim, 0, -1.08, 0, a);
    return a;
  });
  cyl(0.16, 0.18, 0.3, SKIN, 0, 2.95, 0);
  const h = pivot(0, 3.35);
  sph(0.42, SKIN, 0, 0, 0, h).scale.y = 1.1;
  for (const s of [-1, 1]) {
    sph(0.075, 0xffffff, s * 0.15, 0.05, 0.36, h); sph(0.04, 0x1a1a1a, s * 0.15, 0.05, 0.42, h);
    box(0.18, 0.04, 0.04, o.hair, s * 0.15, 0.17, 0.39, h);
  }
  box(0.08, 0.14, 0.1, 0xc99670, 0, -0.04, 0.43, h); box(0.16, 0.03, 0.03, 0x8a4a3a, 0, -0.21, 0.39, h);
  sph(0.45, o.hair, 0, 0.1, -0.1, h);
  if (o.beard) { sph(0.3, o.beard, 0, -0.32, 0.2, h).scale.set(1, 1.2, 0.8); box(0.3, 0.06, 0.07, o.beard, 0, -0.13, 0.42, h); }
  if (o.mustache) box(0.3, 0.06, 0.07, o.hair, 0, -0.13, 0.42, h);
  if (o.hat === 'skullcap') { cap(0.45, 0x1d1d2b, 0, 0.12, 0, h); cyl(0.455, 0.455, 0.07, 0xc9a227, 0, 0.15, 0, h); }
  if (o.hat === 'khan') { cyl(0.5, 0.5, 0.28, 0x5a3b22, 0, 0.32, 0, h); mesh(new T.ConeGeometry(0.42, 0.85, 12), 0x8a1c2b, 0, 0.88, 0, h); sph(0.1, 0xe6b422, 0, 1.32, 0, h); sph(0.12, 0xffffff, 0, 1.45, 0, h); }
  if (o.hat === 'officer') {
    cyl(0.45, 0.45, 0.1, 0x8b1e2d, 0, 0.3, 0, h); cyl(0.52, 0.45, 0.22, o.coat, 0, 0.45, 0, h);
    box(0.5, 0.04, 0.25, 0x1a1a1a, 0, 0.27, 0.42, h); box(0.1, 0.1, 0.03, 0xd8342c, 0, 0.42, 0.5, h);
  }
  if (o.hat === 'ballcap') { cap(0.45, 0xfec50c, 0, 0.12, 0, h); box(0.5, 0.04, 0.3, 0xfec50c, 0, 0.14, 0.5, h); }
  if (o.hat === 'ponytail') { sph(0.2, o.hair, 0, 0.1, -0.5, h); cyl(0.1, 0.06, 0.7, o.hair, 0, -0.3, -0.55, h); cyl(0.2, 0.2, 0.18, 0xd8342c, 0, -0.45, 0, h); }
  if (o.extra === 'officer' || o.extra === 'uniform') for (const s of [-1, 1]) box(0.32, 0.05, 0.22, o.extra === 'uniform' ? 0xe6b422 : 0x5a5c38, s * 0.48, 2.98, 0);
  if (o.extra === 'officer') { const b = box(0.1, 1.5, 0.05, o.belt, 0, 2.2, 0.56); b.rotation.z = 0.6; }
  if (o.extra === 'uniform') for (let i = 0; i < 4; i++) sph(0.05, 0xe6b422, 0, 2.55 - i * 0.25, 0.56);
  if (o.extra === 'sword') { const sw = box(0.08, 1.4, 0.12, 0xc0c6cc, -0.75, 1.4, 0.2); sw.rotation.z = 0.25; box(0.3, 0.08, 0.12, 0xe6b422, -0.6, 2.05, 0.2); }
  if (o.extra === 'book') box(0.4, 0.5, 0.12, 0x6b2a1a, 0, -1.2, 0.2, arms[0]);
  if (o.extra === 'backpack') box(0.8, 1, 0.4, 0xfec50c, 0, 2.2, -0.7);
  g.userData = {legs, arms};
  scene.add(g); return g;
}
function animate(g, walk, t, talking) {
  const {legs, arms} = g.userData, s = Math.sin(t * 9) * walk;
  legs[0].rotation.x = s * 0.6; legs[1].rotation.x = -s * 0.6;
  arms[0].rotation.x = -s * 0.5; arms[1].rotation.x = talking ? -0.9 + Math.sin(t * 4) * 0.25 : s * 0.5;
}
function label(text, g) {
  const c = document.createElement('canvas'); c.width = 512; c.height = 96;
  const x = c.getContext('2d'); x.font = '600 42px Rubik, sans-serif';
  const w = x.measureText(text).width + 40;
  x.fillStyle = 'rgba(13,43,69,.85)'; x.fillRect((512 - w) / 2, 10, w, 76);
  x.fillStyle = '#fff'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(text, 256, 50);
  const s = new T.Sprite(new T.SpriteMaterial({map: new T.CanvasTexture(c), depthTest: false}));
  s.scale.set(8, 1.5, 1); s.position.y = 4.8; g.add(s); return s;
}
for (const [id, n] of Object.entries(NPC)) {
  n.g = person(n.look); n.g.position.set(n.x, height(n.x, n.z), n.z);
  n.g.rotation.y = Math.PI; n.tag = label(n.name, n.g); n.id = id;
}
const player = person({coat: 0x00afca, pants: 0x34507a, boots: 0xf2f2f2, hair: 0x2b1d14, hat: 'ballcap', extra: 'backpack'});

const marker = mesh(new T.OctahedronGeometry(0.7), 0xfec50c, 0, 0, 0, scene, false);
const beam = new T.Mesh(new T.CylinderGeometry(1.2, 1.2, 80, 12, 1, true), new T.MeshBasicMaterial({color: 0xfec50c, transparent: true, opacity: 0.22, depthWrite: false, side: T.DoubleSide}));
scene.add(beam);

// ---------- Items ----------
const ITEM = {
  page: () => new T.Mesh(new T.BoxGeometry(1.2, 0.08, 1.6), new T.MeshLambertMaterial({color: 0xffffff, emissive: 0x666655})),
  gold: () => new T.Mesh(new T.OctahedronGeometry(0.8), new T.MeshLambertMaterial({color: GOLD, emissive: 0x5a4200})),
  map: () => new T.Mesh(new T.BoxGeometry(1.6, 0.1, 1.2), new T.MeshLambertMaterial({color: 0xd8b27a, emissive: 0x3a2a10})),
  compass: () => new T.Mesh(new T.CylinderGeometry(0.7, 0.7, 0.25, 16), new T.MeshLambertMaterial({color: 0xc0c6cc, emissive: 0x333a40}))
};
const ringGeo = new T.RingGeometry(1.4, 1.9, 24).rotateX(-Math.PI / 2), ringMat = new T.MeshBasicMaterial({color: 0xfec50c});
let items = [];
function spawn() {
  items.forEach(i => scene.remove(i.g)); items = [];
  const st = STAGES[S.stage];
  if (!st || !st.task || S.phase !== 'task') return;
  st.task.items.forEach(([kind, x, z, name], k) => {
    if (S.got.includes(k)) return;
    const g = new T.Group(), m = ITEM[kind](); m.castShadow = true;
    m.position.y = 1.5; g.add(m);
    const r = new T.Mesh(ringGeo, ringMat); r.position.y = 0.15; g.add(r);
    g.position.set(x, height(x, z), z); scene.add(g);
    items.push({k, x, z, name, g, m});
  });
}

// ---------- State ----------
const KEY = 'almaty-quest';
const fresh = () => ({stage: 0, phase: 'meet', got: [], x: -30, z: -80, yaw: 0, t0: Date.now()});
let S = fresh();
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} };
function valid(s) {
  return s && Number.isInteger(s.stage) && s.stage >= 0 && s.stage < STAGES.length && ['meet', 'task', 'return'].includes(s.phase) &&
    Array.isArray(s.got) && isFinite(s.x) && isFinite(s.z) && isFinite(s.yaw) && isFinite(s.t0);
}

function objective() {
  const st = STAGES[S.stage], n = NPC[st.npc];
  $('objT').textContent = S.phase === 'task' ? `${st.task.label} (${S.got.length}/${st.task.items.length})`
    : S.phase === 'return' ? `Return to ${n.name}` : `Find ${n.name} ${n.where}`;
}
function target() {
  const st = STAGES[S.stage];
  if (S.phase === 'task' && items.length) {
    let best = items[0];
    for (const i of items) if (Math.hypot(i.x - S.x, i.z - S.z) < Math.hypot(best.x - S.x, best.z - S.z)) best = i;
    return best;
  }
  return NPC[st.npc];
}
let toastT;
function toast(t) { const e = $('toast'); e.textContent = t; e.style.opacity = 1; clearTimeout(toastT); toastT = setTimeout(() => e.style.opacity = 0, 2200); }

// ---------- Dialogue ----------
let dlg = null, speaker = null, muted = false;
const voice = new Audio();
function speak(text) { voice.pause(); if (muted || !speaker) return; voice.src = `audio/${speaker}-${hash(text)}.mp3`; voice.play().catch(() => {}); }
function showLine() { $('dlg').hidden = false; $('ch').innerHTML = ''; $('nx').hidden = false; $('txt').textContent = dlg.lines[dlg.i]; speak(dlg.lines[dlg.i]); $('nx').focus(); }
function say(name, lines, then) { dlg = {lines, i: 0, then}; $('who').textContent = name; showLine(); }
function closeDlg() { voice.pause(); dlg = null; $('dlg').hidden = true; canvas.focus(); }
function advance() {
  if (!dlg || dlg.q) return;
  if (++dlg.i < dlg.lines.length) return showLine();
  const then = dlg.then; closeDlg(); then && then();
}
function ask(name, q, opts, a, then) {
  dlg = {q: true}; $('who').textContent = name; $('txt').textContent = q; speak(q); $('nx').hidden = true; $('dlg').hidden = false;
  $('ch').innerHTML = opts.map((o, k) => `<button data-k="${k}">${k + 1}. ${o}</button>`).join('');
  $('ch').querySelectorAll('button').forEach(b => b.onclick = () => {
    if (+b.dataset.k === a) { toast('Correct!'); closeDlg(); then(); }
    else { b.disabled = true; $('txt').textContent = q + ' Not quite, try again!'; }
  });
  $('ch').querySelector('button').focus();
}
function quiz(name, qs, i, then) {
  if (i >= qs.length) return then();
  const [q, o, a] = qs[i];
  ask(name, quizLine(i, qs.length, q), o, a, () => quiz(name, qs, i + 1, then));
}
function nextStage() { S.stage++; S.phase = 'meet'; S.got = []; objective(); save(); }
function talk(id) {
  const st = STAGES[S.stage], n = NPC[id];
  S.yaw = Math.atan2(n.x - S.x, n.z - S.z); // face the person you talk to
  speaker = id;
  if (st.npc !== id) {
    const idx = STAGES.findIndex(s => s.npc === id);
    return say(n.name, [idx < S.stage ? IDLE.past : IDLE.future]);
  }
  if (S.phase === 'meet') say(n.name, st.talk, () => {
    if (st.quiz) quiz(n.name, st.quiz, 0, () => say(n.name, st.done, nextStage));
    else if (st.task) { S.phase = 'task'; S.got = []; spawn(); objective(); save(); toast(st.task.label + '!'); }
    else finish();
  });
  else if (S.phase === 'task') say(n.name, [`Keep looking! You have found ${S.got.length} of ${st.task.items.length}.`]);
  else say(n.name, st.done, nextStage);
}
function finish() {
  const min = Math.max(1, Math.round((Date.now() - S.t0) / 60000));
  $('endT').textContent = `You walked across Almaty in ${min} min and met Abai Kunanbaiuly, Bauyrzhan Momyshuly, Abylai Khan and Shokan Valikhanov. Thank you for exploring the history of Kazakhstan!`;
  $('end').hidden = false; playing = false;
  try { localStorage.removeItem(KEY); } catch (e) {}
}

// ---------- Input ----------
const keys = new Set();
let playing = false, near = null, drag = null;
addEventListener('keydown', e => {
  if (!playing) return;
  if (['Space', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.code)) e.preventDefault();
  if (dlg) {
    if (dlg.q && /^Digit[1-3]$/.test(e.code)) $('ch').querySelectorAll('button')[+e.code[5] - 1]?.click();
    else if (!dlg.q && ['Space', 'Enter', 'KeyE'].includes(e.code) && !e.repeat) { e.preventDefault(); advance(); }
    return;
  }
  if (e.code === 'KeyE' && near) return talk(near.id);
  if (e.code === 'KeyM') { muted = !muted; return toast(muted ? 'Voices off' : 'Voices on'); }
  keys.add(e.code);
});
addEventListener('keyup', e => keys.delete(e.code));
addEventListener('blur', () => keys.clear());
$('nx').onclick = advance;
canvas.tabIndex = 0;
canvas.onpointerdown = e => { drag = e.clientX; canvas.setPointerCapture(e.pointerId); canvas.style.cursor = 'grabbing'; };
canvas.onpointermove = e => { if (drag !== null) { S.yaw -= (e.clientX - drag) * 0.006; drag = e.clientX; } };
canvas.onpointerup = () => { drag = null; canvas.style.cursor = 'grab'; };

// ---------- Loop ----------
const k = (...c) => c.some(x => keys.has(x)) ? 1 : 0;
let last = performance.now(), saveT = 0, camD = 20, moving = 0;
function update(dt, t) {
  const fx = Math.sin(S.yaw), fz = Math.cos(S.yaw);
  if (playing && !dlg) {
    const f = k('KeyW', 'ArrowUp') - k('KeyS', 'ArrowDown'), r = k('KeyD', 'ArrowRight') - k('KeyA', 'ArrowLeft');
    let mx = fx * f - fz * r, mz = fz * f + fx * r;
    const len = Math.hypot(mx, mz);
    if (len) {
      const sp = (keys.has('ShiftLeft') || keys.has('ShiftRight') ? 26 : 14) * dt / len;
      let x = S.x + mx * sp, z = S.z + mz * sp;
      for (const c of colliders) {
        const dx = x - c.x, dz = z - c.z, ox = c.hw + 0.8 - Math.abs(dx), oz = c.hd + 0.8 - Math.abs(dz);
        if (ox > 0 && oz > 0) { if (ox < oz) x += Math.sign(dx) * ox; else z += Math.sign(dz) * oz; }
      }
      S.x = Math.min(Math.max(x, -150), 190); S.z = Math.min(Math.max(z, -145), 168);
      player.rotation.y = Math.atan2(mx, mz);
    }
    moving = len ? 1 : 0;
  }
  animate(player, playing && !dlg ? moving : 0, t);
  const py = height(S.x, S.z);
  player.position.set(S.x, py, S.z);
  // pull the camera in when a building stands between it and the player
  let want = 20;
  for (let d = 2; d <= 20; d++) if (colliders.some(c => Math.abs(S.x - fx * d - c.x) < c.hw + 0.6 && Math.abs(S.z - fz * d - c.z) < c.hd + 0.6)) { want = Math.max(d - 1.5, 3); break; }
  camD += (want - camD) * Math.min(1, dt * (want < camD ? 12 : 3));
  const sp = dlg && NPC[speaker];
  if (sp) { // conversation shot: both characters from the side
    const vx = sp.x - S.x, vz = sp.z - S.z, l = Math.hypot(vx, vz) || 1, mx = (S.x + sp.x) / 2, mz = (S.z + sp.z) / 2;
    const my = (py + height(sp.x, sp.z)) / 2;
    camera.position.set(mx - vz / l * 9 - vx / l * 2, my + 3.4, mz + vx / l * 9 - vz / l * 2);
    camera.lookAt(mx, my + 2.4, mz);
  } else {
    camera.position.set(S.x - fx * camD, py + 2 + Math.max(camD * 0.55, 10), S.z - fz * camD);
    camera.lookAt(S.x + fx * 6, py + 2, S.z + fz * 6);
  }
  sun.position.set(S.x - 40, py + 100, S.z + 60); sun.target.position.set(S.x, py, S.z);

  near = null;
  for (const n of Object.values(NPC)) {
    const d = Math.hypot(n.x - S.x, n.z - S.z);
    if (d < 12) n.g.rotation.y = Math.atan2(S.x - n.x, S.z - n.z);
    animate(n.g, 0, t, dlg && speaker === n.id); n.tag.visible = !dlg;
    if (d < 4.5 && (!near || d < near.d)) near = {id: n.id, d};
  }
  $('prompt').hidden = !(playing && near && !dlg);
  if (near) $('pn').textContent = NPC[near.id].name;

  for (const i of items) {
    i.m.rotation.y += dt * 2; i.m.position.y = 1.5 + Math.sin(t * 3) * 0.3;
    if (playing && Math.hypot(i.x - S.x, i.z - S.z) < 2.6) {
      scene.remove(i.g); items = items.filter(o => o !== i); S.got.push(i.k);
      const st = STAGES[S.stage], n = st.task.items.length;
      if (S.got.length >= n) { S.phase = 'return'; toast(`Found ${i.name}! Return to ${NPC[st.npc].name}.`); }
      else toast(`Found ${i.name}! (${S.got.length}/${n})`);
      objective(); save();
    }
  }

  const tg = target(), ty2 = height(tg.x, tg.z);
  beam.position.set(tg.x, ty2 + 40, tg.z); beam.visible = !dlg;
  const isNpc = Object.values(NPC).includes(tg);
  marker.visible = isNpc && !dlg;
  if (isNpc) { marker.position.set(tg.x, ty2 + 6 + Math.sin(t * 3) * 0.3, tg.z); marker.rotation.y += dt * 2; }
  const dx = tg.x - S.x, dz = tg.z - S.z;
  $('arrow').style.transform = `rotate(${Math.atan2(dx * -fz + dz * fx, dx * fx + dz * fz)}rad)`;
  $('dist').textContent = Math.round(Math.hypot(dx, dz) * 10) + ' m';

  if (playing && (saveT += dt) > 2) { saveT = 0; save(); }
}
function loop(now) {
  requestAnimationFrame(loop);
  const dt = Math.min((now - last) / 1000, 0.05); last = now;
  update(dt, now / 1000);
  renderer.render(scene, camera);
}

// ---------- Boot ----------
function begin(s) { S = s; $('menu').hidden = true; $('end').hidden = true; playing = true; spawn(); objective(); save(); canvas.focus(); }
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
window.__quest = {get S() { return S; }, warp: (x, z) => { S.x = x; S.z = z; }, talk: id => talk(id)}; // used by the self-check script
}
