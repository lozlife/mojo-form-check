# Mojo Technique Review (Mojo Form Check)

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

## Technique Review (v6)
- Checks four areas like a 1:1 technique review: joint stacking (wrists over elbows on presses, knees over toes, weight over midfoot), posture and control (torso angle, neck, hip sag, swinging), left vs right symmetry (lagging arm, hip shift, uneven shoulders) and range, depth and tempo.
- Range limits (Knee, Hip, Ankle, Shoulder, Back) switch off the depth and end-range checks for that joint; full-range cues are judged against the client's own best rep.
- Live cues in Loz's voice: the main fix after a rep, not repeated every rep; praise on clean reps now and then.
- Report: freeze frame of each rep at the working end with body lines and a plumb line, best vs needs-work frames, fixes grouped by category, save as an image or copy as text for MyPTHub.
- Joint angles (depth, lockout) are only judged side-on, except overhead pressing, pulldowns and raises; knee tracking, hip shift and arm symmetry need a front-on view.

## Filming guide and green light (v7)
- Before every set the app shows a "How to film" guide for the chosen exercise: phone orientation (portrait or landscape), hip height, 2 to 3 metres, which angle and why, lighting and clothing.
- Movements that need both angles (squats, lunges, leg press, bridges) prompt one set side-on and one front-on.
- After tapping start, a green-light check makes sure the whole body (and hands for overhead work) is in frame, they're the right distance, facing the right way and the light is OK, with spoken fixes, before the review begins.
- mojo-dojo-badge.png is The Mojo Dojo logo in a circle, used in the header and as the home-screen icon.

## Voice and camera (v17)
- Loz's clips play through Web Audio, unlocked by every tap, so restarting the camera for the front-on set, the share sheet or locking the phone between sets no longer drops her voice to the phone's backup voice. The audio element and the phone's voice are still there as backups, one line at a time.
- On iPhone (iOS 17+) the cues play like a media app, so the silent switch doesn't mute them.
- The camera now opens on the selfie (front) camera so clients can see themselves and the green light. Flip camera still switches to the back camera.

## Coach view (v18)
- A Coach view toggle on the setup screen (remembered on that phone) adds a live panel: speed now, numbered angles (main joint, torso lean, second joint) with matching numbered markers on the body, and the last rep's score, peak speed and lowering time.
- Every rep now records lifting speed (peak, average, time), worked out from the point carrying the load and scaled from the person's torso length, so speeds are approximate. The report flags how much speed dropped across the set as a fatigue guide.
- Rep by rep checks table: every measured check per rep marked on target, borderline, fix or eased off for a range limit, plus the speed rows. It's in the report (open by default in Coach view) and always in the saved review photo and copied text, so what clients send Loz has the detail.
- Fixed: the green light box now disappears once the set starts.

## Accounts and coach page (v21)
- Optional sign-in with an emailed 6-digit code (Supabase project "Loz Life Clients", Sydney). Signed-in clients' saved sets sync to their account and follow them to any phone; sets already on the phone upload the first time they sign in.
- Coaches (emails listed in the coach_emails table: loz@ and team@lozlife.com) get a Coach page button showing every client's sets, last 7 days volume and recent form scores. Row level security means clients only ever see their own data.
- Clients can delete their account and saved data from My progress.
- Sign-in emails send through Google Workspace SMTP (Supabase > Authentication > Emails).

## Mojo Progress Snapshot (/progress/)

The Leopard Print Belt client tracker lives at formcheck.lozlife.com/progress/. It saves in the browser as before, and once a client signs in (same emailed code, same account as the Technique Review app) it syncs to the `trackers` table. The newest save wins between devices. Signing out clears it from that browser. Coaches open and edit a client's snapshot from the coach page, which links to `/progress/?client=<id>`. Coach edits save straight to the client's row. If the client saved since the coach opened it, the coach save stops and asks for a refresh, and a client browser that is behind a coach edit loads the coach version instead of writing over it.
