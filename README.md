# Undugu Vero Marketing Site

This repository contains the public Undugu Vero marketing site in `apps/web`. It is separate from authenticated UVSE app surfaces. The site uses Next.js, React, TypeScript and Astryx with its own green/yellow theme and repository-managed JSON content.

## Local development

- Node.js: `24.22.3` (`.node-version`)
- pnpm: `12.21.0` (`packageManager`)
- Next.js: `16.5.1`
- React / React DOM: `19.3.1`
- Turborepo: `2.11.14`
- Tailwind CSS / PostCSS integration: `4.3.5`

Run from the repository root with the pinned toolchain:

```sh
fnm exec --using=24.22.3 corepack pnpm@12.21.0 install --frozen-lockfile
fnm exec --using=24.22.3 corepack pnpm@12.21.0 dev
```

The marketing pages and content are locally reviewable. Copy approved server-side values from `.env.example` into the ignored `apps/web/.env.local`. Forms are visibly inactive by default and require Resend credentials, an approved recipient, operator wording and privacy wording before activation. A success state means Resend accepted the email request, not that it reached the recipient's mailbox. The app download records intentionally have no approved destinations. Search-engine indexing is disabled unless `SITE_PUBLISHABLE=true` is explicitly configured after the publication gates are closed.

## Publication dependencies

The marketing site is served on HCode at [site.unduguvero.com](https://site.unduguvero.com/). The 30 December 2026 HTTPS check verified the canonical site, the Privacy Policy and Terms of Service v1.0.2, and the Client and Admin download landing pages.

The download pages await approved Android release metadata and destinations. Enquiry and demo forms are inactive pending the verified sender and the outstanding operator and privacy approvals. See the [content and release status](apps/web/docs/content-status.md).
