# The README crew

## Changing the profile

Open **Actions → Update profile → Run workflow** on `main`. Fill in only the fields you want to change. Blank fields and the palette choice **keep** preserve existing settings. The workflow saves the choices in [profile.json](../profile.json) and regenerates the hand-drawn scenes.

- **Building** and **Learning** each take up to nine tasks of 42 characters each. Enter a list like `Train a model | Test the voice | Ship the demo` to replace a whole row. A single entry changes the first task and keeps the rest. In the JSON file, the first tasks are `working` and `learning`. The remaining tasks live in `workingQueue` and `learningQueue`.
- **Listening to** takes one line of up to 42 characters. It stays visible while the tasks change.
- **Auto-rickshaw sign** takes up to ten printable ASCII characters.
- **Featured repositories** takes four comma-separated public repository names owned by nuhmanpk, excluding forks. Use names up to 40 characters. The links below the conveyor follow the same order.
- **Scene colors** offers backwater, sunset and lavender.
- **Goals** take positive whole numbers for stars, followers and streak days.

The workflow is scheduled for 5:47 AM India time on the 1st and 15th of each month. It also runs on changes to the renderer or settings. It uses the built-in GitHub token. The bot needs permission to push to the default branch. Failed requests or invalid inputs leave the published version intact.

## Local preview

Use Node.js 24 from the repository root.

```sh
npm ci --ignore-scripts
npm test
npm run build
npm run preview
```

Open [localhost on port 4183](http://127.0.0.1:4183/). The preview reads the actual Markdown and reloads after edits to the README or rendered assets. Rebuild after changing the scene source. Use `npm run refresh` to replace the saved public GitHub snapshot. The ordinary build works offline.

Use the [scene player](http://127.0.0.1:4183/show) to pause, scrub or jump to a story. Try [the tow truck](http://127.0.0.1:4183/show?story=tow) or [a visit to the checklist](http://127.0.0.1:4183/show?scene=desk). These controls belong to the local preview. The README embeds the same SVG files directly.

## Scene notes

The drawings use the character designs from [my portfolio](https://github.com/nuhmanpk/portfolio), with its license retained in this folder. The header lettering is outlined Schibsted Grotesk. The generator writes standalone SVG images with CSS animations and a still frame for reduced motion.

- [program.ts](show/program.ts) mixes 30 eight-second stories with skies, gestures and reactions. Each four-minute round plays every story once. All 450 combinations are unique within the hour. A short animation moves each prop and an hour-long CSS animation switches its visibility. A refresh saves a new `sceneSeed` in the snapshot. The order stays the same for everyone viewing that version of the SVG.
- [actor.tsx](actor.tsx) bakes joint rotations and walking poses into CSS. [checklist.tsx](checklist.tsx) solves the two arm angles from the tip of the pencil. [tasks.tsx](tasks.tsx) uses the timing of each pen stroke to cross out the old line, clear the box and type the next task. The lists loop independently. Checkmarks are part of the animation and never change the saved tasks.
- [activity.tsx](activity.tsx) and [river.tsx](river.tsx) turn the last 365 days into a shoreline. Each building represents a calendar week, including partial weeks. Lit windows show active days. A streak can continue through yesterday while today is still open.
- Language percentages count public, non-fork repositories with a primary language. Stars and forks in the artwork use the same owner and exclude forks. The four small badges at the very top use Shields.io and Komarev, which refresh separately.
- Edit [keepsakes.tsx](keepsakes.tsx) for social destinations and [logos.tsx](logos.tsx) for artwork. The generated sections of the README are delimited by HTML comments.
