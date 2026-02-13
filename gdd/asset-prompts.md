# EOTD v1.02 — Ready-to-Use Asset Generation Prompts

Use these prompts directly in your preferred image/audio generation tool. They are tailored for the EOTD v1.02 UI prototype and keep a consistent visual/audio direction.

## Global Style Lock (Use in every visual prompt)
**Append this style block to all image prompts:**

"Top-down board game UI assets for a zombie survival minigame, clean readable silhouettes, slightly gritty comic style, high contrast, muted horror palette, no photorealism, no text labels inside icons, transparent background, centered composition, crisp edges, game-ready 2D asset, consistent art direction across the full set."

---

## 1) Zombie Tokens
### Prompt: Base zombie token set
"Create a token sprite sheet for a top-down zombie board game. Generate 12 unique zombie token icons (same style family, different silhouettes). Circular token feel, undead green-gray skin, torn clothes, readable from small size. Include subtle rim lighting for dark UI backgrounds. Transparent background. Output as a single sprite sheet arranged in 4 columns x 3 rows. Each cell 256x256 px."

### Prompt: Zombie token variants (state set)
"Create 3 state variants for a top-down zombie token: idle, hit, and defeated marker. Keep identical silhouette and proportions across states. Idle = neutral pose, Hit = impact flash / slight recoil, Defeated = flattened/disabled marker look. Transparent background. Export each state as separate PNG at 256x256 px."

### Prompt: Zombie batch for lawn density
"Generate a pack of 24 minimalist zombie token icons for high-count board display. Prioritize readability at very small sizes (24-48 px on screen). Strong shape language, low detail clutter, transparent background, consistent palette with dark blue-gray UI. Export as individual PNG files at 128x128 px each."

---

## 2) Barricade State Icons
### Prompt: Barricade health states (10-step)
"Create a 10-frame barricade durability icon set for a zombie defense board game. Frame 10 = fully reinforced barricade, frame 1 = critically broken barricade. Wood planks + makeshift metal braces. Progressive visible damage from frame to frame. Same camera angle and framing in every icon. Transparent background. Export 10 separate PNG files, each 256x256 px, named barricade_hp_10 to barricade_hp_1."

### Prompt: Barricade compact HUD icons
"Generate compact UI icons for barricade status with 3 tiers: healthy, damaged, critical. Must be readable at 20-32 px size. Flat-shaded, clean silhouette, transparent background. Export 3 PNG files at 128x128 px."

---

## 3) Car Progress Icons
### Prompt: Car repair progression (0% to 100%)
"Create an 11-frame top-down car repair progression icon set for a zombie escape game. Frame 0 = broken/non-functional car, frame 10 = fully repaired escape-ready car. Visual progression should clearly show repaired parts over time (wheels, hood, windows, engine condition, body integrity). Keep same angle, scale, and lighting across all frames. Transparent background. Export as separate PNG files at 256x256 px named car_fix_00 to car_fix_100 in 10% increments."

### Prompt: Garage mini icons
"Generate small HUD icons for car repair milestones at 0%, 30%, 60%, 100%. Strong readability on dark background, simplified details, transparent background. Export 4 PNG files at 128x128 px."

---

## 4) Dice Faces
### Prompt: d6 face icon set (UI)
"Create a complete six-sided dice face icon set (1-6 pips) for a horror-themed board game UI. Slight worn texture, off-white dice body, dark pips, subtle outline for contrast on mixed backgrounds. Keep identical size and perspective. Transparent background. Export 6 separate PNG files at 256x256 px, named dice_1 to dice_6."

### Prompt: Dice roll result badges
"Generate roll result badges for success/fail overlays used on d6 outcomes. Include: success badge (green check style), fail badge (red cross style), neutral badge. Clean vector-like style, transparent background, readable at 16-24 px. Export 3 PNG files at 128x128 px."

---

## 5) SFX Pack
### Prompt: Core gameplay SFX pack
"Create a cohesive SFX pack for a top-down zombie board game minigame. Needed sounds: dice_roll, gun_shot_light, zombie_hit, zombie_down, barricade_repair, car_repair, zombie_attack_barricade, reward_unlock, reward_select, ui_click, ui_error, victory_sting, defeat_sting. Style: arcade-horror, punchy, clean transients, minimal reverb, no voice, no copyrighted motifs. Deliver each sound as both WAV (48kHz, 24-bit) and OGG. Keep individual files short and game-ready (mostly 0.1s-1.2s, stingers up to 2.5s)."

### Prompt: Ambient loop
"Create one seamless ambient background loop for tense zombie siege preparation. Mood: suspenseful but not overwhelming, low-mid intensity, suitable for repeated gameplay rounds. No melody that distracts from SFX. Length 45-90 seconds, perfectly loopable. Deliver WAV + OGG."

### Prompt: Variation pass
"For this existing SFX set, generate 3 variation takes for each gameplay-critical sound: dice_roll, gun_shot_light, zombie_hit, zombie_attack_barricade, ui_click. Keep loudness and tonal character matched so randomization feels natural in-game."

---

## Optional Negative Prompt Block (for image models that support it)
"no text, no watermark, no logo, no blurry edges, no photorealism, no extra limbs, no background scene, no UI frame, no heavy motion blur, no extreme perspective distortion"

---

## Export Checklist
- Images: transparent PNG (plus optional SVG for simple icons)
- SFX: WAV + OGG
- Naming: lowercase snake_case
- Consistency: same angle/lighting per asset family
- Readability target: clear at 24-48 px UI size

## Suggested Folder Targets
- `public/assets/images/zombies/`
- `public/assets/images/barricade/`
- `public/assets/images/car/`
- `public/assets/images/dice/`
- `public/assets/audio/sfx/`
- `public/assets/audio/ambience/`
