# Your Journey

A phone prototype of a scent-memory app: smell something, close your eyes, and capture the memory it brings back.

Built from Figma designs with React, Vite, Tailwind and Motion.

## Run it

```bash
npm install
npm run dev
```

`npx vite build` makes a single self-contained `dist/index.html`.

## What's inside

- **Home**: greeting, the capture orb (a live dot sphere), summary tiles
- **Capture flow**: close your eyes → emotion wheel → place → person → feeling → "You just found it again" → memory detail
- **Collection**, **Moments** (today and calendar), **Journey** (map, weekly ring, insight, reports)

## Design system: paper journal

Tokens live in `src/styles/theme.css`.

- **Colour**: warm paper, brown-black ink, one honey accent for actions. Memory tones (rose, apricot, blush, honey, sage, fog, lilac) belong to memories only: scents, places, people and the dot animations.
- **Type**: Playfair Display for titles and words that carry feeling; DM Sans for labels, body and controls. Use the `t-display`, `t-title`, `t-heading`, `t-body`, `t-caption`, `t-label`, `t-voice` classes.
- **Buttons**: `btn btn-primary` (honey) for the one action on a screen; `btn btn-secondary` for the rest.

## Motion

The dots carry the transitions. The Home orb morphs into the capture sphere (`src/app/flow/DotOrb.tsx`). The sphere morphs into the emotion wheel. The feeling spiral (`FeelingDots.tsx`) gathers into the first memory bubble.
