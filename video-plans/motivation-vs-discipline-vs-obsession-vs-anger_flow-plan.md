# Motivation vs Discipline vs Obsession vs Anger — Google Flow (Veo) Recreation Plan
**Format:** 9:16 vertical · minimalist 2D stick-figure · connected ~8 s clips
**Style tag:** Code Engine (B) / B9 — vertical stickman psychology short

---

## ⚠️ READ FIRST — Verification status

The reference video was **not attached** to the session that produced this plan, so it could not be watched frame by frame. This plan is built from the visual specification you wrote (black background, grey metal gym rig, pull-up bar, 4 glowing figures, small grey figures below, Day 1 / 30 / 100 / 365 / final question), plus the standard storytelling logic of this genre.

Everything below is marked like this:

| Mark | Meaning |
|---|---|
| ✅ | Taken directly from your brief, so safe to use |
| 🔍 VERIFY | A reconstruction. Check it against the reference before generating and edit the prompt if it differs |

**Before generating:** play the reference once with this document open and fill in the **Verification Sheet (Section 0)**. It takes about 5 minutes and makes every prompt below match the original. The prompts are written so you only need to change the bracketed `[ ]` values.

---

## 0. Verification Sheet (fill in from the reference)

| Item | Placeholder in this plan | Your value from the reference |
|---|---|---|
| Total runtime | ~52 s (6 × 8 s + 1 × 4 s) 🔍 | |
| Left-to-right order of characters | Motivation · Discipline · Obsession · Anger 🔍 | |
| Starting pose | All four hanging from the bar 🔍 | |
| Day 1 rep counters (M / D / O / A) | [12] / [5] / [10] / [15] 🔍 | |
| Day 30: who drops out? | Motivation 🔍 | |
| Day 30 counters | — / [8] / [25] / [20] 🔍 | |
| Day 100: who drops out? | Anger 🔍 | |
| Day 100 counters | — / [15] / [40] / — 🔍 | |
| Day 365: what happens to Obsession? | Glow overheats, body cracks, falls 🔍 | |
| Day 365 counters | — / [30] / — / — 🔍 | |
| What the small lower figures do | Quit and walk off over time 🔍 | |
| Final question text | "WHICH ONE ARE YOU?" 🔍 | |
| Weather effects (rain / dust) and where they appear | Dust Day 1, rain Day 100 🔍 | |
| Music | Dark ambient piano + low pulse 🔍 | |

---

## 1. Reference-video analysis (reconstruction)

### 1.1 Core concept ✅
Four inner "drivers" are personified as stick figures training on the same pull-up bar. Over a time-lapse of one year, the video shows which driver lasts. The audience is asked to identify with one of them.

### 1.2 Narrative logic 🔍 VERIFY
| Act | Time jump | What it says |
|---|---|---|
| Setup | Day 1 | Everyone starts. Motivation and Anger look strongest; Discipline looks weakest. |
| Test 1 | Day 30 | **Motivation** fades: its glow dims, it lets go of the bar and disappears. Feelings are temporary. |
| Test 2 | Day 100 | **Anger** burns out: an explosive flare, then the orange glow turns to embers and it drops. |
| Test 3 | Day 365 | **Obsession** overheats: the red glow intensifies until the figure cracks or collapses. Unsustainable. |
| Resolution | Final | **Discipline** alone is still doing slow, identical reps. The counter is the highest. |
| Question | End card | "WHICH ONE ARE YOU?" |

### 1.3 Design observations ✅ (from brief) + 🔍 (details)
- **Format:** vertical 9:16, locked-off camera, flat 2D, almost no depth except glow bloom and particle parallax.
- **Characters:** four main stick figures with circular heads and single-stroke limbs. Colour carries meaning: white = calm or neutral, red = Obsession, orange = Anger.
- **Environment:** near-black void; a thin grey metallic gym rig (two uprights and a horizontal pull-up bar); faint warm-yellow bokeh lights far in the background.
- **Lower section:** smaller white or grey stick figures, read as "everyone else" or the crowd. 🔍 Verify whether they train, watch, or leave.
- **Typography:** bold condensed sans-serif labels (names, DAY X, counters).
- **Effects:** soft neon bloom per character, floating dust motes, rain in a darker chapter 🔍, light flicker on transitions.
- **Pacing:** each "Day" is a chapter of about 8 s. A text card or cut marks each jump.

---

## 2. Visual style guide

### 2.1 Frame and composition (fixed for every clip)
```
┌──────────────────────────┐  9:16  (1080×1920)
│   top 0–18%  : TITLE / DAY X text zone (added in edit)
│   18–24%     : character NAME labels (added in edit)
│   ~26%       : ════ horizontal grey pull-up bar ════
│   26–58%     : 4 main figures hanging / pulling, evenly spaced
│   58–66%     : rep COUNTERS under each figure (added in edit)
│   66–70%     : thin grey floor line of the rig
│   70–95%     : small grey/white background figures
│   bottom 5%  : safe margin (platform UI)
└──────────────────────────┘
```
- The camera is **static** in every clip. No pans, no zooms, no rotation.
- The rig uprights sit at about 6% and 94% of the frame width. The bar spans between them.
- Figure spacing: the centres of the four figures sit at about 20%, 40%, 60% and 80% of the frame width.
- **Leave the text zones empty in generation.** All text is added in the edit.

### 2.2 Colour palette
| Element | Colour | Hex (suggested) |
|---|---|---|
| Background | Near-black, slight blue-grey lift | `#07080A` → `#0D0F12` vignette |
| Rig / bar | Brushed grey metal, thin highlight | `#6E7378` body, `#B8BDC2` highlight |
| Motivation | Bright white, strong soft bloom | `#FFFFFF`, glow `#FFFFFF` 60% |
| Discipline | Clean white, tight steady glow | `#F2F2F2`, glow `#E8EEF5` 30% |
| Obsession | Neon red | `#FF2A2A`, glow `#FF0000` 70% |
| Anger | Neon orange | `#FF7A1A`, glow `#FF5A00` 70% |
| Background figures | Dim grey or white | `#8A8F94` at 60–80% opacity |
| Bokeh lights | Warm yellow | `#F5C15A` at 15–25% opacity, blurred |

### 2.3 Lighting rules
- The only key light comes from the characters' own glow. Each figure casts a faint coloured spill onto the bar above it.
- Background bokeh stays dim and out of focus and never competes with the figures.
- There are no hard shadows on the ground. At most, a faint soft glow pool on the floor line below each figure.

### 2.4 Typography (edit only)
- Font: **Bebas Neue**, **Anton** or **Oswald Bold** (condensed, all caps). 🔍 Match to the reference.
- Names: white, 46–56 px at 1080 w, letter-spacing +40.
- DAY X: white, 120–150 px, centred in the top zone.
- Counters: monospaced digits, coloured to match each character.

---

## 3. Character consistency guide

> You are building the characters in Flow yourself. Use these as the **reference descriptions** to attach to each character's Ingredient so all generations agree.

### Shared skeleton (all 4 main figures, identical)
- The head is a perfect circle outline, **not filled**, with a diameter equal to about 22% of body height.
- Body: one straight torso line, two arm lines, two leg lines. Elbows and knees bend, with no visible joints or hands or feet; the line ends are rounded.
- Line thickness: uniform, about 1.2% of frame width (≈13 px at 1080 w). The same weight applies to the head outline.
- Height: hanging figure from hand to foot ≈ 30% of frame height.
- No face, no clothes, no muscles, no gradients on the strokes. The line is solid colour plus outer glow.

### Per-character identity
| Character | Colour | Glow behaviour | Movement personality |
|---|---|---|---|
| **MOTIVATION** | Bright white | Large soft bloom, sparkle particles. **Fades over time** | Fast, bouncy, enthusiastic early reps; later slows, slumps, lets go |
| **DISCIPLINE** | White (slightly cooler, calmer) | Tight, constant glow; **never changes** | Slow, identical, metronomic reps with perfect form, the same tempo in every clip |
| **OBSESSION** | Red | Glow **grows** stronger and hotter over time; heat shimmer, red sparks | Relentless, jerky, never rests; trembling arms later |
| **ANGER** | Orange | **Flares** in bursts, ember particles; burns out to dull ash grey | Explosive kipping reps, shaking the bar, then sudden collapse |

### Background figures
- About 4–8 small figures at roughly 40% of the main figures' size, line weight ≈ 0.7%, grey `#8A8F94`, no glow.
- 🔍 VERIFY their role. The default here: they stand or train at the start and leave one by one at each time jump, so that by Day 365 the area is empty.

### Consistency rules
1. Each figure keeps the same slot (20/40/60/80%) in every clip. A figure that drops out leaves its slot **empty**; the others do not move over.
2. The colour of a figure never changes, except for the scripted fading of Motivation and the burning out of Anger.
3. The bar, the rig and the background are identical in every clip. Use the same **start frame** taken from the last frame of the previous clip.

---

## 4. Chronological storyboard

> Timestamps assume 7 clips (about 52 s). 🔍 Re-time to the reference.

### SCENE 1: Opening / Day 1 setup (00:00–00:08)
1. **Start frame:** an empty black frame. The grey rig fades in from 0%, with the bar catching a thin highlight sweep from left to right.
2. **Positions:** the four figures stand under the bar in slots 20/40/60/80%. Small grey figures stand scattered in the lower area.
3. **Actions:** each figure's glow switches on in turn, from left to right (white, white, red, orange) with a soft flicker. All four jump up and grab the bar together and hang.
4. **Emotion:** neutral and ready. Motivation bounces slightly with excitement; Anger's shoulders are tense.
5. **Background:** warm bokeh fades in at 15%. Light dust motes drift.
6. **Camera:** locked.
7. **Animation:** glow ignition is a quick flash then settles; the jump to the bar uses anticipation (crouch) then snap.
8. **End frame:** all four hang still from the bar, arms straight.
9. **Leads to:** the reps begin.

### SCENE 2: Day 1 reps (00:08–00:16)
1. **Start:** the end frame of Scene 1.
2. **Positions:** unchanged.
3. **Actions:** all four do pull-ups at different tempos. Motivation is fast and bouncy, Discipline slow and even, Obsession fast and precise, Anger explosive and kipping so the bar shakes. Lower figures do small reps or watch.
4. **Emotion:** high energy from everyone; Discipline is calm.
5. **Background:** dust motes; brief glow spikes on each rep.
6. **Camera:** locked.
7. **Animation:** glow pulses at the top of each rep.
8. **End:** all four are back in a dead hang. A short light flicker suggests a time cut.
9. **Leads to:** DAY 30.

### SCENE 3: Day 30 — Motivation fades (00:16–00:24)
1. **Start:** the same frame; the background is slightly darker. 🔍 One or two lower figures are already gone.
2. **Positions:** all four on the bar.
3. **Actions:** Discipline repeats its exact Day-1 rhythm. Obsession speeds up. Anger is still strong. Motivation does one slow rep, then hangs, sags, and its glow dims to about 20%. Its hands slip off the bar, it drops softly to the floor, and it dissolves into white particles that drift up and vanish.
4. **Emotion:** Motivation is tired and disappointed; the others keep going.
5. **Background:** fewer bokeh lights.
6. **Camera:** locked.
7. **Animation:** Motivation's dissolve uses the particles of its own glow.
8. **End:** slot 20% is empty. The other three are mid-hang.
9. **Leads to:** DAY 100.

### SCENE 4: Day 100 — Anger burns out (00:24–00:32)
1. **Start:** slot 1 empty, three figures hanging. 🔍 Light rain starts falling in the background.
2. **Actions:** Anger does three violent reps; the glow flares to its maximum and throws embers. On the fourth rep it stalls halfway, the glow collapses to dull grey ash, it lets go and falls, and it crumbles into grey ash that settles. Discipline keeps its steady tempo, unaffected. Obsession's red glow grows hotter, its arms trembling slightly.
3. **Emotion:** Anger is rage, then exhaustion. Discipline is calm. Obsession is strained.
4. **Background:** thin diagonal rain streaks catching faint rim light; most lower figures are gone.
5. **Camera:** locked. A small screen shake (2–4 px) on Anger's last flare can be added **in the edit only**.
6. **End:** slots 1 and 4 empty; Discipline and Obsession hang.
7. **Leads to:** DAY 365.

### SCENE 5: Day 365 — Obsession overheats (00:32–00:40)
1. **Start:** two figures. The rain stops; the air is still, with heavy dust.
2. **Actions:** Obsession does frantic reps; the red glow intensifies to a white-hot core with red edges, heat shimmer rises, and red cracks or sparks run down its limbs. Its body shakes, and it does one last rep as it burns too bright. The glow then pops into a burst of red sparks, the figure falls, and it fades to a dim red outline on the floor before disappearing. Discipline does the same slow rep it did on Day 1, with no change in glow.
3. **Emotion:** Obsession is desperate and consumed. Discipline is unchanged.
4. **End:** only Discipline is on the bar (slot 40%). The lower area is empty.
5. **Leads to:** the final reveal.

### SCENE 6: Final — Discipline remains (00:40–00:48)
1. **Start:** Discipline alone in a dead hang. The black is deeper, and the bokeh returns softly.
2. **Actions:** Discipline does 2–3 slow, perfect pull-ups at its signature tempo. At the top of the last rep its glow brightens gently (not a flare: a steady swell to about 130%), and it holds the chin above the bar for one beat.
3. **Emotion:** quiet strength.
4. **Camera:** locked. Do **not** push in. If you want emphasis, use a slow 103% scale in the edit only.
5. **End:** Discipline holds at the top of the rep, glowing steadily.

### SCENE 7: End card (00:48–00:52, about 4 s)
1. **Start:** the end of Scene 6.
2. **Actions:** Discipline lowers to a dead hang and stays still. Everything except Discipline's glow dims to 40%.
3. **End:** a still frame for the question text added in the edit.

---

## 5. Google Flow prompts (generation order)

### How to generate in Flow
1. Create a project and set **aspect ratio 9:16**.
2. Add your four character Ingredients (plus the rig/background Ingredient, if you made one).
3. Clip 1: use **Ingredients to Video** with all four characters plus the environment.
4. Clips 2–7: use **Frames to Video** with the **last frame of the previous clip as the start frame**, or use **Extend** in Scenebuilder. Keep the ingredients attached.
5. Paste the **Global style block** in front of every clip prompt. It is the same each time and keeps the style locked.

### 🔒 GLOBAL STYLE BLOCK (paste at the top of every prompt)
```
Vertical 9:16 minimalist 2D stick-figure animation, flat vector line art, completely static locked-off camera, no camera movement. Nearly black background (#07080A) with a subtle dark vignette. A thin brushed grey metallic gym pull-up rig: two slim vertical posts near the left and right edges of the frame and one horizontal pull-up bar across the upper third of the frame. Very faint, heavily blurred warm-yellow bokeh lights far in the background. Four main stick figures of identical proportions and identical uniform line thickness, circular outlined heads, no faces, no clothing, rounded line ends, evenly spaced under the bar at 20%, 40%, 60% and 80% of the frame width, left to right: MOTIVATION (bright white with a large soft white glow), DISCIPLINE (clean cool white with a tight steady glow), OBSESSION (neon red with red glow), ANGER (neon orange with orange glow). Each figure's glow lightly illuminates the bar above it. Smaller dim grey stick figures without glow in the lower part of the frame. Fine floating dust particles. Clean, smooth, frame-consistent animation. No text, no letters, no numbers on screen.
```

---

### CLIP 1: 00:00–00:08 · Opening / Day 1 setup
**B. Purpose:** introduce the world and the four drivers on equal footing.

**C. Flow prompt:**
```
[GLOBAL STYLE BLOCK]

The shot opens on pure black. Over the first second the grey metal pull-up rig fades in, and a thin silver highlight slides along the horizontal bar from left to right. The four main stick figures stand on the floor line directly beneath the bar in their fixed positions; the small grey figures stand scattered in the lower portion of the frame. One at a time from left to right, each main figure's glow switches on with a brief soft flicker: MOTIVATION ignites bright white with sparkling particles, DISCIPLINE ignites a calm, steady cool white, OBSESSION ignites neon red, ANGER ignites neon orange with a few drifting embers. MOTIVATION bounces lightly on its feet with excitement; ANGER's shoulders hunch with tension; DISCIPLINE stands perfectly still; OBSESSION stares up at the bar. At about the six-second mark all four crouch slightly, then jump together and grab the bar with both hands, swing gently once, and settle into a still dead hang with arms fully straight. Warm background bokeh slowly fades up to a faint glow. Dust motes drift slowly upward. The final frame shows all four figures hanging motionless from the bar, evenly spaced, glows steady.
```
**D. Camera/animation:** locked camera. Glow ignitions about 0.4 s apart; the jump uses anticipation (a 3-frame crouch) and a small overshoot swing.
**E. Continuity:** this clip establishes the slots, bar height, glow sizes and lower figures used in every later clip.
**F. Negative prompt:**
```
camera movement, zoom, pan, dolly, rotation, 3D, realistic humans, faces, eyes, clothing, muscles, cartoon style, thick outlines, colour gradients on limbs, extra characters, text, letters, numbers, logos, watermark, bright background, daylight, floor texture, characters changing size, characters swapping positions, extra limbs, morphing heads
```
**G. Previous connection:** none (first clip).

---

### CLIP 2: 00:08–00:16 · Day 1 reps
**B. Purpose:** show four personalities through four ways of doing the same exercise.

**C. Flow prompt:**
```
[GLOBAL STYLE BLOCK]

Start frame: all four main figures hanging still from the bar, exactly as in the previous shot. They begin doing pull-ups at different rhythms. MOTIVATION pulls up fast and bouncy with big energetic swings, its bright white glow pulsing larger at the top of every rep and throwing small sparkles. DISCIPLINE pulls up slowly and smoothly, about one rep every two seconds, perfect straight-body form, chin just over the bar, controlled descent, glow perfectly constant. OBSESSION pulls up quickly and precisely without any pause, its red glow pulsing on each rep. ANGER does explosive kipping pull-ups, legs swinging hard, slamming up so that the bar visibly vibrates, orange embers flying off its body. The small grey figures in the lower area do small slow movements or watch. Dust particles drift. In the last second all four return to a still dead hang, and the whole frame dips briefly in brightness as if a moment of time has passed. End frame: all four hanging still, arms straight.
```
**D. Camera/animation:** locked. Each figure's tempo must stay **distinct** and readable. The bar vibrates only from Anger's slot.
**E. Continuity:** same slots and glow sizes as the end of Clip 1. Discipline's tempo set here (1 rep per 2 s) is its **signature** for every later clip.
**F. Negative prompt:** *(same as Clip 1)* `+ synchronized movement, all figures moving identically, figures letting go of the bar, figures leaving frame`
**G. Previous connection:** start frame = last frame of Clip 1 (all four dead-hanging).

---

### CLIP 3: 00:16–00:24 · Day 30, Motivation fades
**B. Purpose:** a feeling is temporary, so Motivation quits.

**C. Flow prompt:**
```
[GLOBAL STYLE BLOCK]

Start frame: all four main figures hanging from the bar; the background is slightly darker and fewer warm bokeh lights are visible; two of the small grey figures in the lower area have disappeared. DISCIPLINE continues its slow, identical pull-ups, one rep every two seconds, glow unchanged. OBSESSION's pull-ups are faster than before and its red glow is slightly larger. ANGER keeps doing explosive kipping pull-ups with orange embers. MOTIVATION, on the far left, manages one slow heavy pull-up, then hangs with its body sagging and its head drooping forward. Its white glow dims steadily from bright to faint. Its fingers slip, it drops softly to the floor, its shoulders slump, and its body dissolves upward into drifting white light particles that fade into the darkness. Its position under the bar is left empty. End frame: an empty space at the far left; DISCIPLINE, OBSESSION and ANGER hanging from the bar.
```
**D. Camera/animation:** locked. The dissolve takes about 2 s; the particles rise slowly and do not cover other figures.
**E. Continuity:** the other three stay in their 40/60/80% slots and must **not** move over to fill the gap.
**F. Negative prompt:** *(Clip 1 list)* `+ Motivation reappearing, other figures shifting position, explosion, fire on Motivation, Motivation changing colour`
**G. Previous connection:** start = last frame of Clip 2, darkened by about 10% in the scene description.

---

### CLIP 4: 00:24–00:32 · Day 100, Anger burns out
**B. Purpose:** rage is explosive but runs out.

**C. Flow prompt:**
```
[GLOBAL STYLE BLOCK]

Start frame: the far-left position is empty; DISCIPLINE, OBSESSION and ANGER hang from the bar. Thin, faint diagonal rain streaks begin falling in the dark background, catching tiny glints of light. Most of the small grey figures in the lower area are now gone. ANGER, on the far right, does three violent, explosive pull-ups; with each one its orange glow flares brighter and larger and it throws showers of glowing embers, the bar vibrating. On the fourth pull-up it stalls halfway up, trembling. Its orange glow collapses from bright orange to dull grey within one second, its body turns ash-grey, its hands release, and it falls to the floor, where it crumbles into grey ash flakes that settle and fade. DISCIPLINE continues its slow identical rhythm, one rep every two seconds, completely unaffected. OBSESSION keeps pulling up; its red glow is now noticeably hotter and its arms tremble slightly. End frame: only DISCIPLINE and OBSESSION hang from the bar, in the second and third positions; the first and fourth positions are empty; light rain continues.
```
**D. Camera/animation:** locked; do not ask for camera shake (add it in the edit). The flare-to-ash collapse should feel like a fire going out.
**E. Continuity:** the empty slot 1 stays empty. Discipline's tempo matches Clip 2.
**F. Negative prompt:** *(Clip 1 list)* `+ heavy storm, lightning, puddles, wet reflections on characters, Anger turning red, Motivation reappearing, figures sliding sideways`
**G. Previous connection:** start = last frame of Clip 3 with rain added.

---

### CLIP 5: 00:32–00:40 · Day 365, Obsession overheats
**B. Purpose:** obsession burns too hot to last.

**C. Flow prompt:**
```
[GLOBAL STYLE BLOCK]

Start frame: only DISCIPLINE (second position) and OBSESSION (third position) hang from the bar; the rain has stopped; the air is still and filled with slow, heavy dust particles; the lower area of the frame is completely empty. OBSESSION pulls up frantically, faster and faster; its red glow intensifies into a white-hot core with red edges, heat shimmer rises above it, and thin glowing red cracks spread along its arms and legs while red sparks spit from its body. It shakes violently through one final pull-up, then its glow bursts into a shower of red sparks; the figure drops from the bar, lands as a dim red outline on the floor, and fades out completely. Throughout, DISCIPLINE performs the same slow, controlled pull-up it has always done, one rep every two seconds, its cool white glow perfectly constant and calm. End frame: DISCIPLINE alone hanging from the bar in the second position; every other position empty.
```
**D. Camera/animation:** locked. The overheat builds over about 5 s; the spark burst lasts about 0.5 s and the sparks fall with gravity.
**E. Continuity:** Discipline's slot, size and glow stay identical to Clip 2.
**F. Negative prompt:** *(Clip 1 list)* `+ fire engulfing the frame, smoke covering Discipline, gore, blood, Discipline changing colour, rain`
**G. Previous connection:** start = last frame of Clip 4 with the rain removed.

---

### CLIP 6: 00:40–00:48 · Final, Discipline remains
**B. Purpose:** the payoff. Consistency wins.

**C. Flow prompt:**
```
[GLOBAL STYLE BLOCK]

Start frame: DISCIPLINE hangs alone from the bar in the second position; the rest of the bar is empty; the background is deep black with the faint warm bokeh lights slowly returning. DISCIPLINE performs three slow, perfect pull-ups at exactly the same calm tempo as before, one every two seconds, straight body, controlled descent. On the last pull-up it holds with its chin above the bar, and its cool white glow swells gently and steadily, not a flash, to slightly brighter, softly lighting the bar and the empty rig around it. A few dust particles drift slowly through the light. End frame: DISCIPLINE holding at the top of the pull-up, glowing steadily, completely still.
```
**D. Camera/animation:** locked. The glow swell is slow (about 1.5 s ease-in-out).
**E. Continuity:** do not move Discipline to the centre; it stays in the 40% slot. (The empty slots are the visual point.)
**F. Negative prompt:** *(Clip 1 list)* `+ other characters, ghosts of other characters, lens flare, god rays, camera push-in, Discipline moving to centre`
**G. Previous connection:** start = last frame of Clip 5.

---

### CLIP 7: 00:48–00:52 · End card plate (generate 8 s, use about 4 s)
**B. Purpose:** a clean, quiet plate for the final question text.

**C. Flow prompt:**
```
[GLOBAL STYLE BLOCK]

Start frame: DISCIPLINE holding its chin above the bar in the second position, glowing steadily. It slowly lowers itself into a still dead hang with arms straight and then stays completely motionless. The rig and background dim slightly so that DISCIPLINE's calm white glow is the brightest thing in the frame. Dust drifts very slowly. The upper area of the frame remains empty dark space. The final frame is a calm, still composition.
```
**D. Camera/animation:** locked; the clip is almost static.
**E. Continuity:** same slot and glow as Clip 6.
**F. Negative prompt:** *(Clip 1 list)* `+ any new movement, other figures, flashes`
**G. Previous connection:** start = last frame of Clip 6.

---

## 6. Scene-to-scene continuity instructions

| Cut | Carry over (must match) | Changes allowed |
|---|---|---|
| 1 → 2 | Dead-hang pose, slots, glow size, lower figures | none |
| 2 → 3 | Slots, Discipline tempo | Background darkens about 10%; 2 lower figures removed |
| 3 → 4 | Empty slot 1, three figures hanging | Rain added; more lower figures removed |
| 4 → 5 | Empty slots 1 & 4, Discipline + Obsession | Rain removed; lower area empty |
| 5 → 6 | Discipline alone in slot 2 | Bokeh returns softly |
| 6 → 7 | Discipline pose at top of rep | Global dim |

**Practical tips**
- Always export the **last frame** of the approved clip and feed it in as the next start frame. Do not rely on text descriptions alone.
- Generate **3–4 variations** per clip and pick the one where slot positions and line weights match best.
- If a figure drifts sideways, regenerate rather than fixing it in the edit, because the empty slots are part of the story.
- Hide a small mismatch at each cut with the **DAY X** text flash and a 4–6 frame dip to black.

---

## 7. Text and counter editing guide

> All values 🔍 VERIFY against the reference. Replace the placeholders with what you see; do **not** keep a number you cannot read in the original.

### 7.1 Persistent elements
| Element | Text | Position (1080×1920) | Style |
|---|---|---|---|
| Name labels | MOTIVATION · DISCIPLINE · OBSESSION · ANGER | y ≈ 400, centred on x = 216 / 432 / 648 / 864 | Condensed caps, 34–40 px, colour = character colour, +40 tracking, soft outer glow 6 px |
| Rep counters | numbers | y ≈ 1170, same x centres | Bold condensed digits, 60–72 px, character colour |

**Names must fit:** "MOTIVATION" and "DISCIPLINE" are the widest. At 1080 w each slot is about 216 px wide, so 34–38 px Bebas fits. 🔍 If the reference stacks names or uses smaller text, follow it.

When a character drops out, its **name and counter fade to 25% opacity** (or turn grey with a strike-through). 🔍 Verify which the original does.

### 7.2 Text timeline
| Time | Element | Animation |
|---|---|---|
| 00:00.5 | Title "MOTIVATION vs DISCIPLINE vs OBSESSION vs ANGER" 🔍 (if present) | Fade + 6 px rise, hold 2.5 s, fade out |
| 00:03 | Name labels appear, left to right, 0.3 s apart (timed to glow ignitions) | Flicker-on (3 frames off/on) |
| 00:07.5 | **DAY 1** | Hard cut in, scale 110%→100% over 6 frames, hold 1.5 s |
| 00:08–00:16 | Counters tick up with each visible rep | +1 per rep, 2-frame scale pop 115% |
| 00:16 | **DAY 30** | Same as DAY 1 + 4-frame dip to black before |
| 00:19–00:21 | Motivation counter freezes at [12] 🔍 then fades to 25% | Opacity fade 0.5 s |
| 00:24 | **DAY 100** | Same style |
| 00:28–00:30 | Anger counter freezes at [__] 🔍, turns grey | Colour fade orange→grey 0.5 s |
| 00:32 | **DAY 365** | Same style |
| 00:37–00:38 | Obsession counter glitches (2–3 random-digit frames), freezes, fades | Glitch effect |
| 00:40 | Discipline counter keeps ticking: final value [__] 🔍 | Final number glows brighter |
| 00:48 | **"WHICH ONE ARE YOU?"** 🔍 | Typewriter or word-by-word, 70–90 px, white, centred y ≈ 330 |
| 00:51 | Optional CTA ("Comment below" / follow) 🔍 only if in reference | Fade |

### 7.3 Counters: how to animate
- **CapCut:** Text → add a text layer per number value and cut on each rep (fastest, the most accurate to visible reps). Alternatively use a "Number counter" text template, retimed.
- **Premiere Pro:** Essential Graphics text layer per counter. Use cuts per rep, or the **Numbers** effect (Effects → Generate → Numbers) keyframed. Turn on "Hold" interpolation so values step instead of rolling.
- Sync each +1 to the frame where the figure's chin passes the bar.

---

## 8. Sound design guide

> The original audio could not be heard, so this is a **recommended** design. 🔍 If the reference uses a specific music track or voiceover, match its mood and timing, and use licensed music only.

### 8.1 Music
- **Mood:** dark, cinematic and minimal: sparse piano or felt-piano motif over a low sub pulse (≈70–80 BPM), building gradually. Search terms for licensed libraries (Epidemic Sound, Artlist, YouTube Audio Library): *"dark motivational piano"*, *"cinematic tension minimal"*, *"discipline ambient"*.
- **Structure:** Day 1 is sparse; Day 30 adds strings; Day 100 adds percussion hits on Anger's flares; Day 365 rises to the peak; the Final strips back to solo piano; the End card ends on a single sustained note or silence.

### 8.2 SFX placement
| Time | Sound | Notes |
|---|---|---|
| 00:00–00:01 | Low metallic shimmer / sweep | Bar highlight sweep |
| 00:03–00:05 | 4 × soft "neon hum on" ticks | One per glow ignition, panned L→R |
| 00:06 | Hands grabbing the metal bar (clank) + creak | Layer 4 grabs, slightly offset |
| 00:08–00:16 | Subtle rep breaths / fabric whooshes, bar creaks | Keep low; Anger's reps get a metallic rattle |
| each DAY card | Deep impact "boom" + short reverse swell before | Same sound every time = a motif |
| 00:19–00:21 | Soft descending chime + airy particle sparkle | Motivation dissolve |
| 00:22 → 00:31 | Light rain bed (−22 dB) | Day 100 only |
| 00:26–00:28 | Fire whooshes on Anger's flares → crackle → low "thud" + ash hiss | Burnout |
| 00:33–00:37 | Rising electrical whine / heat sizzle | Obsession overheating |
| 00:37 | Spark burst + glass-like crack, then silence 0.5 s | Obsession falls |
| 00:40–00:48 | Only Discipline's steady breath + single bar creak per rep | Minimal; let the music carry |
| 00:48 | Soft low hit under the question | Then hold room tone |

### 8.3 Mix
- Target **−14 LUFS** integrated for Reels/Shorts/TikTok; true peak −1 dBTP.
- Duck the music −4 dB under the DAY impacts.

---

## 9. Final CapCut / Premiere Pro editing timeline

**Project:** 1080×1920, 30 fps (or 24 to match Flow output), Rec.709.

| Track | 0–8 | 8–16 | 16–24 | 24–32 | 32–40 | 40–48 | 48–52 |
|---|---|---|---|---|---|---|---|
| V1 video | Clip 1 | Clip 2 | Clip 3 | Clip 4 | Clip 5 | Clip 6 | Clip 7 (trim 4 s) |
| V2 overlay | — | — | dust overlay (screen, 20%) | rain overlay (optional, screen 15%) | heat-shimmer / spark overlay (optional) | — | — |
| V3 text | Title, names | DAY 1, counters | DAY 30, counters | DAY 100 | DAY 365 | final counter | WHICH ONE ARE YOU? |
| V4 grade | Global adjustment layer: crush blacks to `#07080A`, +10% glow (Gaussian blur copy, screen 30%), slight vignette, light film grain 3% |
| A1 music | ─────────── one continuous track, build to 00:37, strip back at 00:40 ─────────── |
| A2 SFX | per table 8.2 |
| A3 ambience | dust room tone | | | rain | | | |

**Transitions between clips:** straight cuts, with a 4–6 frame dip to black at each DAY card. No sliding or zooming transitions.

**Export:** H.264, 1080×1920, 15–20 Mbps VBR, AAC 320 kbps. Keep a ProRes master.

---

## 10. Quality-control checklist

**Before generating**
- [ ] Section 0 verification sheet filled in from the reference
- [ ] Order of characters, counters and dropout order confirmed
- [ ] The four character Ingredients built with identical skeleton and line weight

**After each clip**
- [ ] 9:16 output, no camera movement
- [ ] Each figure in its correct slot (20/40/60/80%) and the empty slots stay empty
- [ ] Line thickness and head size match the previous clip
- [ ] Colours correct (no red/orange swap, Motivation and Discipline distinguishable)
- [ ] No text or numbers generated in the frame
- [ ] Discipline tempo ≈ 1 rep / 2 s in every clip
- [ ] The start frame matches the previous clip's end frame

**After the edit**
- [ ] Every counter value matches the reference (no guessed numbers left in)
- [ ] The text sits inside the safe zone (top 250 px and bottom 320 px clear of platform UI)
- [ ] Every +1 is synced to the moment the chin passes the bar
- [ ] SFX are aligned with on-screen events; music is licensed
- [ ] Loudness about −14 LUFS
- [ ] Watched once on a phone, sound off: is the story still clear from the text alone?
- [ ] Watched once with sound: do the DAY impacts land?
