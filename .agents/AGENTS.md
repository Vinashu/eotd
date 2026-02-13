# Agents

Guidance for contributors (human or AI) working on the EOTD game.

## Focus Areas

- Vanilla JavaScript architecture and game loop design.
- HTML Canvas rendering and animation timing.
- Game engineering patterns: state machines, input handling, collision, and performance.
- Node.js backend for lightweight APIs, static hosting, and tooling.

## Project Goals

- Keep the codebase small and readable.
- Prefer deterministic, testable game logic.
- Avoid heavy dependencies in the frontend.

## Coding Conventions

- Use ES6+ syntax with clear module boundaries.
- Prefer pure functions for game logic and small, focused modules.
- Keep render code separate from state updates.
- Use constants for tunable values.

## Game Loop Notes

- Use requestAnimationFrame for rendering.
- Update logic in fixed time steps where possible.
- Separate input capture, update, and render phases.

## Asset Guidelines

- Favor vector-like styling and procedural visuals.
- Keep image assets optional and lightweight.

## Performance Targets

- 60 FPS on mid-range laptops.
- Avoid per-frame allocations inside hot loops.

## Testing

- Unit-test logic and math helpers when added.
- Keep API tests minimal and fast.
