# Undugu Vero marketing site design brief

## Direction

Community-led editorial presentation using the approved green and yellow identity, warm light surfaces, readable typography and real supplied photography. The homepage introduces the Foundation and the two initial CBOs, then connects community purpose with platform capabilities. Photographs are illustrative and do not establish a subject's identity or programme participation.

## Structure and interaction

- Home, purpose, community overview and individual Kawangware/Imara pages, capability overview/detail pages, partnerships, demonstration, enquiry, app availability, FAQ, privacy and terms.
- Member and Admin app cards remain unavailable until their release details and destinations are approved.
- Community, demo and partnership forms remain disabled by default and require configured server-side Resend delivery, an approved recipient, operator wording and privacy wording.
- Native reduced-motion preference removes transitions and smooth scrolling. Keyboard focus remains visible.

## Component and theme mapping

- Astryx v0.7.22 owns the branded theme and primary buttons.
- `undugu-theme.ts` uses the supplied green/yellow palette, typography assignments and font files. The public website remains separate from the authenticated `uvse-web` BFF.
- No SurfaceKit code or stylesheet is included at runtime.

## Boundaries

Mission pillars describe aims; platform features describe software scope; neither establishes an active CBO program. Current capability availability, legal/operator wording, participation details and app distribution require approval. Internal evidence stays in `docs/`.
