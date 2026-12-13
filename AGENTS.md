# UVSE marketing site

This repository owns the public Undugu Vero marketing website at the agreed `uvse-site` path. Keep it separate from `uvse-web`, which owns authenticated app/BFF behavior and Sanity legal publishing. This is a content and marketing surface, not browser parity for member or administrator product workflows.

- Use the supplied green/yellow palette, typography policy, logo and licensed fonts in `apps/web/brand` and `apps/web/public`.
- Use Astryx for React components and the custom Undugu theme. Do not add SurfaceKit runtime styles or dependencies.
- Keep capability scope, availability, programme status, organization identity and financial terms distinct. The public copy must not imply a programme, outcome, eligibility, rate or availability without approved evidence.
- Treat community imagery as illustrative; do not identify subjects as members or programme participants.
- Keep editorial evidence and verification notes in `apps/web/docs/`; never pass them to client components or public pages. Customer-facing availability wording is a separate public projection.
- Keep forms and app downloads inactive until approved recipients, legal/privacy wording, release metadata and destinations are supplied. Report an enquiry as accepted only after Resend accepts the email request; do not claim mailbox delivery.
- Activate forms only with server-side `MARKETING_FORMS_ENABLED`, `RESEND_API_KEY`, `RESEND_FROM_EMAIL`, `MARKETING_TO_EMAIL`, `MARKETING_PRIVACY_APPROVED` and `MARKETING_OPERATOR_APPROVED` configured. Keep recipient details and provider keys out of browser code.
- Keep `SITE_PUBLISHABLE` false until public content and migration/redirect review are approved. Do not configure hosting, DNS or deploy from this repository without a separate release instruction.
- Use Node.js 24.22.3 and pnpm 12.21.0. Preserve the repository's dependency pins and lockfile.
