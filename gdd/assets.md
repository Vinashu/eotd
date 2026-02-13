# UI Asset Plan (EOTD v1.02)

## Required for current MVP
No external assets are required for the current implementation.
The UI uses only:
- HTML/CSS components
- Canvas-drawn shapes for board zones, zombies, and progress bars
- Native text labels/buttons

## Recommended for production polish
1. App logo / title mark
2. Zombie token sprite set (idle + hit variants)
3. Barricade icon set (full, damaged, critical)
4. Garage/car icon set (repair progress states)
5. Dice face icons (d6, 1-6)
6. Reward icons (A/B/C/D effects)
7. UI sound effects (roll, hit, repair, reward, win/lose)
8. Background ambience loop

## Suggested file structure
- `public/assets/images/`
- `public/assets/icons/`
- `public/assets/audio/`

## Suggested technical constraints
- Images: SVG preferred for UI icons, PNG for textured art
- Audio: `.ogg` + `.mp3` fallback
- Keep each texture/icon under 200 KB where possible
- Keep full asset pack under ~10 MB for web delivery
