# Undugu Vero Site

This repository contains one private pnpm workspace app at `apps/web`. Its only authored page is `/`, with the title `Undugu Vero`.

## Toolchain and local checks

- Node.js: `24.22.3` (`.node-version`)
- pnpm: `12.21.0` (`packageManager`)
- Next.js: `16.5.1`
- React / React DOM: `19.3.1`
- Turborepo: `2.11.14`
- Tailwind CSS / PostCSS integration: `4.3.5`

Run from the repository root:

```sh
corepack pnpm install --frozen-lockfile
corepack pnpm lint
corepack pnpm typecheck
corepack pnpm build
corepack pnpm --filter @unduguvero/uvse-site-web exec next start --hostname 127.0.0.1 --port 3100
python3 scripts/solo_governance.py verify
```

The production build is in `apps/web/.next`. `next start` defaults to port 3000 and binds `0.0.0.0`; the local command above explicitly uses loopback and port 3100. No application environment variables or secrets are required.
Governance verification records the current clean source; shared hooks remain intentionally uninstalled.

## Future hosting configuration

This site is intentionally unhosted. For a future HCode or compatible generic Node host, use the repository root as the workspace directory, install with `corepack pnpm install --frozen-lockfile`, build with `corepack pnpm build`, and start with `corepack pnpm start`. Set the platform's `PORT`; Next.js listens on that port and binds `0.0.0.0` by default. The runtime output is the Next.js `.next` directory; retain the app's runtime dependencies and generated build output.

For Vercel, use the repository root as the project root so the root lockfile and workspace configuration remain available, select the Next.js framework, and use `corepack pnpm install --frozen-lockfile` and `corepack pnpm build`. Leave output-directory detection to the Next.js framework integration. No deployment project, domain, credential, or provider integration is configured here.
