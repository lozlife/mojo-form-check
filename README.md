# Mojo Form Check

Live AI form coaching for chest press, leg press and lat pulldown, spoken in Loz's ElevenLabs voice,
plus volume tracking (weight x reps) over time with a progress chart, CSV download and a copy-to-MyPTHub summary.
The volume log is saved on each client's phone (browser storage), so it stays on that device.

## Files
- index.html: the whole app
- gen-voice.mjs: makes the voice clips from ElevenLabs
- voice/: the clips go here (one mp3 per line, e.g. voice/lat_chest.mp3)

## 1. Make the voice clips (once)
You need Node 18+, the ElevenLabs API key and the voice ID of Loz's cloned voice
(ElevenLabs > Voices > Loz's voice > copy Voice ID).

    ELEVENLABS_API_KEY=your_key ELEVENLABS_VOICE_ID=your_voice_id node gen-voice.mjs

or, with Doppler holding both secrets:

    doppler run -- node gen-voice.mjs

It makes 48 short clips (about 1,300 characters in total). Clips that already exist are
skipped, so to redo one, delete its mp3 and run it again.

To change what Loz says, edit the VOICE_LINES block near the top of the script in index.html,
delete the matching mp3 and rerun the generator.

## 2. Deploy
Upload the whole folder (index.html plus the voice folder) to a Vercel project, for example
formcheck.lozlife.com. The camera only works on an https link.

Never put the ElevenLabs API key in index.html or the voice folder. The app only plays the
finished mp3 files, so the key never leaves your computer.

If a clip is missing, the app falls back to the phone's built-in voice for that line.
