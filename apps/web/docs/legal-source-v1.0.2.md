# Public legal content source

The legal-page snapshot in `content/legal/approved-current-v1.0.2.json` was read from the canonical UVSE legal endpoint on 2026-12-18 21:53:36 UTC:

`https://api.unduguvero.com/api/v1/legal/current`

Both documents identify version 1.0.2 and were effective at `2026-11-30T22:21:00Z`. Their `content` strings are byte-for-byte UTF-8 verified against the SHA-256 `content_hash` returned with each publication:

| Document | SHA-256 |
| --- | --- |
| Privacy Policy | `904f7e64dd31fa2703a105098af102caa350a29a307de8e6cb7529e73eac41d7` |
| Terms of Service | `ca646e486de0d31e25d4a0b4d896ed8530451b55f83c28e2d5ec23d2a9796e47` |

The API's internal document identifiers are omitted from the public-site snapshot. The page renderer verifies the stored content hash at build/render time and renders the approved Markdown subset through typed React elements without injecting HTML.
