# Undugu Vero marketing site guidance

- This app owns the public website in the `uvse-site` repository. It is separate from authenticated `uvse-web` product behavior.
- Use the supplied green/yellow identity, custom Astryx theme, licensed fonts, logo and authorized photographs.
- Use semantic HTML and the authored responsive site CSS for editorial layouts; use Astryx components where they fit.
- Keep internal evidence notes in `docs/`; only send explicit public projections to client components.
- Community imagery is illustrative. Do not imply a pictured person belongs to a CBO or takes part in a named programme.
- Keep member/Admin downloads unavailable until release metadata and approved URLs are supplied.
- Lead forms require the private form enable flag, Resend key/sender/recipient and operator/privacy approval flags. Do not expose recipient details or provider keys in browser code.
- Keep indexing disabled and this repository unhosted until publication instructions are provided.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
