# Content and release status

This repository implements the marketing site in the agreed `uvse-site` project. The homepage copy follows marketing brief v3.2. HCode serves the [canonical marketing site](https://site.unduguvero.com/). The 30 December 2026 HTTPS check found indexing enabled for the home and legal pages, with the contact page excluded. The published [Privacy Policy](https://site.unduguvero.com/privacy) and [Terms of Service](https://site.unduguvero.com/terms) show version 1.0.2.

## Items that still block forms and Android distribution

- The owner-approved support recipient is configured in the ignored local env file. Resend delivery remains inactive until a rotated API key and verified sender are configured. A retention period and approved privacy notice are still required.
- Confirm the operator wording, contact details and consent/retention disclosure used for enquiries.
- Verified public availability, role and platform for each capability record. The credit roadmap remains marked planned.
- Separate approved distribution URLs, release status and access instructions for Member and Admin apps.
- Approved CBO participation descriptions and routing contacts. The site does not state programs, eligibility, registration or outcomes.
- Verify any additional redirects and migration scope before changing the existing public domain. The 30 December smoke verified the `/apps` and `/enquire` legacy redirects.

The source images are illustrative. Their subjects are not identified as members, beneficiaries or program participants. The site does not publish financial rates, eligibility promises, testimonials, impact statistics or public app access claims. Form activation additionally requires server-side Resend credentials and recipient plus `MARKETING_PRIVACY_APPROVED=true` and `MARKETING_OPERATOR_APPROVED=true`. Resend keys and recipient addresses must not be committed or exposed to the browser.
