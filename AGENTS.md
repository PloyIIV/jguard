<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

## Working on JGUARD

- For route, asset, or content ownership, consult [Where to make changes](README.md#where-to-make-changes). Edit the active App Router components. Keep the migration scripts for historical reference because they overwrite component files.
- For scroll animation changes, start at `app/_components/reveal-heading.tsx`. Keep heading text readable on initial load and with reduced motion. Check that animation preserves line wrapping and that the download heading appears as one unit.
- For contact form changes, verify required-field validation and draft generation with sample data. Stop at the draft during verification.
- For code changes, run `npm run build`. For visual or interaction changes, verify the affected route in a browser at desktop and narrow widths.
