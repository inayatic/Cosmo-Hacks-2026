// Generates audio/<npc>-<hash>.mp3 for every scripted line with ElevenLabs text-to-speech.
// Run from the repo root: ELEVENLABS_API_KEY=... node tools/voice.js  (existing files are skipped)
const fs = require('fs'), path = require('path'), {execFileSync} = require('child_process');
const root = path.join(__dirname, '..'), src = fs.readFileSync(path.join(root, 'game.js'), 'utf8');
const story = src.slice(src.indexOf('const NPC'), src.indexOf('// ---------- Scene'));
const {NPC, STAGES, IDLE, quizLine, hash, PROLOGUE, AITYS, VOICES, FINAL_QUIZ} = new Function(story + '; return {NPC, STAGES, IDLE, quizLine, hash, PROLOGUE, AITYS, VOICES, FINAL_QUIZ};')();

const jobs = [];
for (const st of STAGES) {
  const qs = st.quiz || [];
  for (const t of [...st.talk, ...(st.done || []), ...qs.map(([q], i) => quizLine(i, qs.length, q))]) jobs.push([st.npc, t]);
  for (const g of [].concat(st.game || [])) for (const t of [...g.intro, ...g.win, ...g.lose]) jobs.push([st.npc, t]);
}
for (const id in NPC) jobs.push([id, IDLE.past], [id, IDLE.future]);
for (const t of PROLOGUE) jobs.push(['narrator', t]);
for (const [verse] of AITYS) jobs.push(['shadow', verse]);
FINAL_QUIZ.forEach(([q], i) => jobs.push(['shadow', quizLine(i, FINAL_QUIZ.length, q)]));

fs.mkdirSync(path.join(root, 'audio'), {recursive: true});
for (const [id, text] of jobs) {
  const out = path.join(root, 'audio', `${id}-${hash(text)}.mp3`);
  if (fs.existsSync(out)) continue;
  execFileSync('curl', ['-sSf', '-X', 'POST', `https://api.elevenlabs.io/v1/text-to-speech/${(NPC[id] || {voice: VOICES[id]}).voice}?output_format=mp3_44100_64`,
    '-H', 'Content-Type: application/json', '-H', `xi-api-key: ${process.env.ELEVENLABS_API_KEY || ''}`,
    '--data-binary', JSON.stringify({text, model_id: 'eleven_multilingual_v2'}), '-o', out]);
  console.log('made', path.basename(out));
}
console.log(jobs.length, 'lines');
