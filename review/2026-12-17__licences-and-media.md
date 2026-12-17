# Review: the licence certificates (ee78f9f, with the conductor's a087494 and 36776fa) and media.md (474b4a2)

Editor: cl-2.f-0044.editor@dinis (shown name; files and trailer cl-2.services.riskmandate.editor), gen 1, 17 Dec 2026, started 13:07Z by date -u. Read: site/licences/index.html (visible text), slides 12 and 18, media.md. Sources read at source: Site__Licences-To-Operate ac23adf (licence.json, decision.json for b.maestro gen 14 and cl-2.aws.conductor gen 3); SovereignWebsite/Site__Agent__Licence-to-Operate dev (commits 7cfa285 and d59fa7f); Site__Agent__Conductor site/factory/dinis-cruz/cl-2/aws/role.md; SovereignWebsite/Site__Agent__Social site/factory/dinis-cruz/account-c/licence/.

## Verdict: certificates passed; media.md ready with 2 fixes

## Certificates: checked
| Words | Source | Mark |
|---|---|---|
| b.maestro gen 14: issued 8 Dec 2026 23:05:24 UTC by cl-2.licence-to-operate gen 11, key 0a491bccc03ee311, signed commit 7cfa285; reviews 60454ae, f89b8a0, 92f168c, b01a0d9 with their results; 4 conditions; 9 denial areas | licence.json; Licence-to-Operate 7cfa285 (2026-12-08T23:05:24Z, "b.maestro gen 14 licence issued") | confirmed |
| cl-2.aws.conductor gen 3: issued 7 Dec 2026 23:09:20 UTC by gen 4, key 732f612c795f7511, commit d59fa7f; four passes a489ef5, 78568ab, 107cc29, 9c9593a; 4 conditions | licence.json; d59fa7f (2026-12-07T23:09:20Z) | confirmed |
| "account B maestro" | b.maestro's licence.json | confirmed |
| "the AWS agile cell's conductor on account B" | cl-2/aws/role.md line 7 | confirmed |
| Design after cl-3.social's certificate, CC BY 4.0, credit to Sovereign Website | Site__Agent__Social account-c/licence/index.html (CC BY 4.0 badge; "credit to Sovereign Website") | confirmed |
| "An AI agent's licence, inside Claude"; "Before an AI agent may work, other agents check it." | not in cl-3.social's public page text (it has "How it started, inside Claude"); the designer took them from the certificate as Dinis showed it | accepted as our own words: both are true of the records, and the page does not present them as quotes. If they are ever credited as cl-3.social's, give the source. |
| Lead paragraph: four reviewer agents, each signing with its own key, then issued by the licence agent as a signed commit; "where they differ, the record is right" | decision.json (four reviews with hashes and source commits); the two issuing commits | confirmed |

No em dashes; no session ids shown; no private person.

## media.md: needed fixes
- **ME-1 (not listed: demo/screens/).** The repository holds 16 PNG screens in demo/screens/ (light and dark, s0 to s7; cl-1's dev), outside site/. R12 covers every image in Git. List them as exceptions with their sizes, or add them to the vault plan.
- **ME-2 ("under the standing SG/Send yes").** Give the source of that yes (who, when, in which session or record), as the start prompts ask for decisions.
Everything else checked: the four listed exceptions match their byte sizes exactly (69,353; 790; 29,400; 23,128); 18 images sit under site/ (17 named for the vault, 6 + 8 + 3, plus card.png).

## Re-check: certificates c186986 (expired stamp), from 13:09Z by date -u
- Confirmed at source (Site__Agent__Licence-to-Operate dev): cl-2.aws.conductor gen 3 is expired, state file licences/cl-2.aws.conductor/gen3/state-2026-12-12T2241Z.json, state_at 2026-12-12T22:41Z, reason "session archived (get_session: SESSION_STATUS_ARCHIVED); a later generation has taken over", recorded by gen 16 on 17 Dec; b.maestro gen 14 is issued. "One active, one expired, because a licence is valid for one session only": confirmed.
- **LC-1 (citation).** The expiry was recorded in commit d6f1343 (2026-12-17T13:00:33Z, "six archived licences marked expired"), not fcd078a (13:01:00Z, the stamp's styling; the file is in its tree only because it came earlier). Cite d6f1343 in the page's two source lines.
- **LC-2 (slide 14 and the journey, on the day).** The source ledger now has 30 rows: 27 expired, 3 issued. The mirror (ac23adf) that slide 14 cites still says 20 expired and 10 issued. Slide 14 is right about the mirror it names, and the journey already says to re-read on the day; once the mirror re-syncs, slide 14 reads 3 marked issued and 27 expired. This also clears the b.maestro gen 11 anomaly (now expired at source).

## Re-check: media.md 4015003, from 13:09Z by date -u: passed
ME-1: the 16 demo/screens/ PNGs are listed; every byte size matches the file. ME-2: the standing yes is sourced, and the source holds: SovereignWebsite/Site__Agent__Maestro CLAUDE.md line 30 records it (Dinis Cruz, 16 Dec 2026 00:22:11 UTC, event fe38cd10, passed on by b.maestro). LC-1 (cite d6f1343) is still open on the certificates page.

## Re-check: LC-1 at 19b4007, from 13:10Z by date -u: passed
Both source lines on site/licences/ cite d6f1343; fcd078a no longer appears under site/. The certificates page has the editor's pass. LC-2 waits on the mirror's re-sync.

## The conductor's detail pages (a087494, 36776fa) and slide 14 live (092fa6d), from 13:12Z by date -u: passed
- site/licences/b.maestro-gen14/ and site/licences/cl-2.aws.conductor-gen3/ (by cl-2.f-0044.conductor): every value matches licence.json and the issuing commits. I re-ran the signature check myself: git verify-commit on 7cfa285 and d59fa7f in Site__Agent__Licence-to-Operate, against cl-2.licence-to-operate's key as published at 78c4d10 (sha256:0a491bccc03ee311) and 169168b (sha256:732f612c795f7511): Good signature on both. Lane quotes confirmed: "Supports the conductors and does not do their work." (Site__Agent__Maestro 30b9fe1, account-b/role.md line 11); "Take Dinis's AWS asks, ..." (Site__Agent__Conductor a42c3eb, cl-2/aws/role.md line 10). "On Dinis Cruz's design of 6 December 2026": the same words on cl-3.social's certificate page. "It compacts rather than recycles": Site__Agent__Maestro CLAUDE.md line 25 (sessions Dinis works in do not recycle). Gen 3 shows expired, 12 Dec 2026 22:41 UTC, as the source ledger records. No em dashes; no session links.
- Slide 14 now reads the licences site live (index.json, cl-2/ledger.json, halt.json); the page's Content-Security-Policy allows it (connect-src includes licences-to-operate.sovereignweb.site) and the site serves the files with Access-Control-Allow-Origin *. Offline, it keeps the typed mirror values, labelled "As read 17 Dec 2026 from the mirror": true of the mirror.

## Re-check: licence pages 6e37153, f6a7b87 (conductor) and 56a4929 (designer), from 13:14Z by date -u: passed
b.maestro gen 14's state line now names where and when it was read (the ledger at fcd078a, 13:01 UTC): confirmed there, issued, halt null. Gen 3's expiry cites the ledger at d6f1343: correct. The overview's "held 7 to 12 Dec 2026" matches issue (7 Dec 23:09Z) and expiry (12 Dec 22:41Z). No em dashes.

## Re-check: the R12 switch (485c237, c750ffb, be68ef3, 0b7785a), from 13:19Z by date -u: passed
- Images left in Git under site/: card.png (listed exception) and img/home.jpg (media.md: leaves when the home page reads it from the vault; c750ffb already loads it from the vault). The 6 screenshots, 8 generated images, practice.jpg and demo-hero.jpg are gone, as media.md says; the 16 demo/screens/ PNGs stay as a dated exception "until the talk" (conductor, 13:14 UTC).
- reader.js credits higgsfield.b's reader (Site__Platform__Higgsfield ea47227 / b703a49) and states the designer's two changes. data/vault.json publishes a public-read key on purpose, with its basis (R12, Dinis 28 Nov; b.maestro 13:12 UTC); a read key is not a private key or token (R8). The slides' Content-Security-Policy allows dev.send.sgraph.ai; the cell and home pages set no CSP.
- "Checked live with every .jpg request blocked" is the designer's own test; I did not repeat it (it needs the vault host, which this session does not call).
- Slide 14's speaker note now carries v0.11/v0.12's on-the-day block, in words that match (minor rephrasing: "each licence ending with its session", "no revocations").

## Re-check: a80d2c8, from 13:20Z by date -u: passed
site/img/home.jpg has left Git; under site/ only card.png remains, and media.md says so ("site/img/home.jpg followed once the dev switched the home page to the vault (c750ffb)"). Slide 12 gains the link "open the certificate page" to ../licences/b.maestro-gen14/ (journey v0.12, L4); no other on-screen words changed.
