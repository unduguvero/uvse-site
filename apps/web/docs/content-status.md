# Content and release status

This repository implements the marketing site in the agreed `uvse-site` project. The homepage copy follows marketing brief v3.2. The site remains unhosted, and indexing is disabled until an owner-approved publication pass.

## Items that still block public activation

- The owner-approved support recipient is configured in the ignored local env file. Resend delivery remains inactive until a rotated API key and verified sender are configured. A retention period and approved privacy notice are still required.
- Approved public operator identity, privacy statement, terms and contact details.
- Verified public availability, role and platform for each capability record. The credit roadmap remains marked planned.
- Separate approved distribution URLs, release status and access instructions for Member and Admin apps.
- Approved CBO participation descriptions and routing contacts. The site does not state programs, eligibility, registration or outcomes.
- Redirect inventory for the existing Undugu public website before any domain migration.

The source images are illustrative. Their subjects are not identified as members, beneficiaries or program participants. The site does not publish financial rates, eligibility promises, testimonials, impact statistics or public app access claims. Form activation additionally requires server-side Resend credentials and recipient plus `MARKETING_PRIVACY_APPROVED=true` and `MARKETING_OPERATOR_APPROVED=true`. Resend keys and recipient addresses must not be committed or exposed to the browser.
