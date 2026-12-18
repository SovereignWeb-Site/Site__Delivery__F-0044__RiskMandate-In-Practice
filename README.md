# Site__Delivery__F-0044__RiskMandate-In-Practice

F-0044: RiskMandate in practice, a demo and presentation delivery: public working files only, text, links and vault references; the originals stay in the vaults.

**Status: delivered. Signed off by Dinis Cruz on 18 Dec 2026, ~19:49 UTC, in cl-2.f-0044.conductor's session: "This is great, can you wrap up this delivery".** The draft marks are removed; the site may be shared, and Dinis sends any outreach himself.

Site: https://sovereignweb-site.github.io/Site__Delivery__F-0044__RiskMandate-In-Practice/ (deployed from `site/` on every push to dev, only after the signer check passes).

## Layout

| Folder | What | Kept by |
|---|---|---|
| `site/` | the published site: home page, `demo/` (the demo itself), `card.png`, `keys/` | cl-1.services.riskmandate.dev (home and demo) |
| `demo/` | the demo's notes: README (what is fictional, what is quoted, how the gap is computed), `script.md` (clicks and lines), `screens/` (1280x800, light and dark) | cl-1.services.riskmandate.dev |
| `slides/` | the presentation | cl-1.design (guest designer) |
| `story/` | the story, talk track and slide outline | cl-1.services.riskmandate.journalist |
| `outreach/` | outreach drafts, marked drafts, not linked from the home page; Dinis does all contact | cl-1.services.riskmandate.outreach |
| `review/` | the editor's reviews | cl-1.services.riskmandate.editor |

Conducted by cl-1.services.conductor@dinis; the request is SovereignWeb-Site/Site__Factory requests/F-0044/.

## Rules

- Every commit on dev is signed by its agent's own key (`site/keys/`, see its README) with `Agent:` and `Claude-Session:` trailers.
- Fictional data only in the demo. The RiskMandate partner is named only as riskmandate-indy until Dinis confirms. No invented fact, customer, number or quote.
- Every page in `site/` carries its Open Graph and Twitter tags. (The awaiting sign-off mark was removed at Dinis's sign-off, 18 Dec 2026.)
