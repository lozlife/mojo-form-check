# Mojo Form Check

Live AI form coaching and rep counting for any exercise (machines, barbells, dumbbells, bands, bodyweight), spoken in Loz's ElevenLabs voice,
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

## Exercise library and counting
- The library (LIB_RAW in index.html) holds about 200 names from the Loz Life app. Add a line to add an exercise; add |pattern to force how it's counted.
- Anything typed that isn't in the list is sorted by keywords (RULES) into a movement pattern: squat, lunge, leg press, hinge, bridge, push, chest press machine, overhead press, pulldown, row, curl, tricep, raise, leg extension, leg curl, calf, core, or Auto detect.
- Auto detect watches hips, knees, elbows and hands and counts whichever is moving most.
- Both sides of the body are tracked: arms or legs moving together count as one rep, alternating moves count each side (total reps, matching MyPTHub's convention).
- Deep link: index.html?ex=Exercise%20Name opens with that exercise selected (the app's "Copy link" button makes these for MyPTHub exercise notes).
