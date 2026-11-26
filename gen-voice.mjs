// Makes the voice clips for Mojo Form Check in Loz's ElevenLabs voice.
// Run from this folder:  ELEVENLABS_API_KEY=xxx ELEVENLABS_VOICE_ID=yyy node gen-voice.mjs
// (or with Doppler:      doppler run -- node gen-voice.mjs)
// Needs Node 18 or newer. Existing clips are skipped, so delete a file to remake it.
import { readFile, writeFile, mkdir, access } from 'node:fs/promises';

const KEY = process.env.ELEVENLABS_API_KEY, VOICE = process.env.ELEVENLABS_VOICE_ID;
if (!KEY || !VOICE) { console.error('Set ELEVENLABS_API_KEY and ELEVENLABS_VOICE_ID first.'); process.exit(1); }
const MODEL = process.env.ELEVENLABS_MODEL || 'eleven_multilingual_v2';

const html = await readFile(new URL('./index.html', import.meta.url), 'utf8');
const m = html.match(/\/\*VOICE_LINES\*\/([\s\S]*?)\/\*END_VOICE_LINES\*\//);
if (!m) { console.error('Could not find VOICE_LINES in index.html'); process.exit(1); }
const lines = JSON.parse(m[1]);
await mkdir(new URL('./voice/', import.meta.url), { recursive: true });

let made = 0, skipped = 0;
for (const [key, text] of Object.entries(lines)) {
  const out = new URL(`./voice/${key}.mp3`, import.meta.url);
  try { await access(out); skipped++; continue; } catch {}
  const res = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${VOICE}?output_format=mp3_44100_128`, {
    method: 'POST',
    headers: { 'xi-api-key': KEY, 'Content-Type': 'application/json', Accept: 'audio/mpeg' },
    body: JSON.stringify({ text, model_id: MODEL, voice_settings: { stability: 0.45, similarity_boost: 0.85, style: 0.35, use_speaker_boost: true } }),
  });
  if (!res.ok) { console.error(`${key}: ${res.status} ${await res.text()}`); process.exit(1); }
  await writeFile(out, Buffer.from(await res.arrayBuffer()));
  console.log(`made ${key}.mp3  "${text}"`); made++;
}
console.log(`Done. ${made} new clips, ${skipped} already there.`);
