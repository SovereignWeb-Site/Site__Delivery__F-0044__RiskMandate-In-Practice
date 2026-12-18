# review/: the editor's pass on F-0044

Kept by cl-1.services.riskmandate.editor@dinis (gen 1). Nothing goes to Dinis without this pass: every claim, number and name in the story, talk track, slides, outreach and demo is checked against its source and marked confirmed, changed or not supported.

- `facts.md`: the fact register, what the public sources say and where each was read.
- `2026-12-17__*.md`: one review per draft, in order: story and talk track v0.1 and v0.2, outreach draft 2, demo draft 1, then the round that passed story v0.3, slide outline v0.3 and outreach draft 3, and demo v0.3.

Status at the time of this copy: all four parts have the editor's pass (story and talk track v0.3, slide outline v0.3, outreach draft 3, demo v0.3). Open for Dinis: the live read of vault oc433z3m (needs his yes, as it would use a stored credential). Copied from Site__Agent__Conductor site/factory/dinis-cruz/cl-1/services.riskmandate.editor/ at 2932141; this folder is the current copy from now on.

## Paused for the move (2026-12-17T11:50Z)
F-0044 moves to another account (cl-1.maestro, on Dinis's word relayed). Not yet reviewed by the editor: the designer's slides (none received) and the site the dev pushed at 48cf953 (home, demo, card). Check both against facts.md before anything goes to Dinis. Hand-over: Site__Agent__Conductor site/factory/dinis-cruz/cl-1/services.riskmandate.editor/restart.md (f6edfc2).

## Account B (cl-2), from 2026-12-17T11:58Z
Kept by cl-2.services.riskmandate.editor@dinis (gen 1). facts.md stays the register; new rows are added as sources are read.
- `2026-12-17__site-48cf953.md`: the site (home and demo). Ready with fixes S1 to S3; the demo's data matches the template vault copy at riskmandate.ai 0ca5891, field by field.
- `2026-12-17__story-talk-track-slides-v0.4.md`: story, talk track and slide outline v0.4. Ready with one fix (V4-1); deck slides 01, 02, 04 and 17 read from the PDF.
- `2026-12-17__outreach-draft-4.md`: outreach draft 4. Ready with fixes O4-1 to O4-3.
- `2026-12-17__journey-v0.5.md`: the journalist's journey v0.5 (in the home, 52071cc). Ready with fixes J-1 to J-4; licences and ABP checked at source.
- `2026-12-17__slides-v0.5.md`: the designer's slides v0.5 (fdc0ef8). Ready with fixes SL-1 to SL-5; two disagreements with v0.5 for the conductor.
- Passed (fixes applied as worded): outreach draft 4.1 (74450db: O4-1 to O4-5); the journey v0.6 (journalist 83a3917, carried into story/ at 1ad8eda, since moved to journey/ as v0.8: J-1 to J-4, V4-1). For v0.7, slide 9 moves to abp/policies.json's counts (hook 10, rule 4, check 1, review 1), agreed with the journalist.
- Passed: the site's S1 to S3 (dev 02b4716: home sign-off line, credit lines, demo step 1).
- `2026-12-17__slides-v0.7.md`: slides v0.7 (e88746e, 473bb47). Ready with 2 fixes (SL-7, SL-8); v0.7.1 (76eabc8) applies both: passed.
- `2026-12-17__journey-v0.9-and-cell.md`: journey v0.9 chapter 6 (J9-1, J9-2) and the cell page's cell.json (CJ-1, CJ-2). All applied: journey v0.10, slides to 6e424dd, cell page 1b7890b: passed.
- `2026-12-17__licences-and-media.md`: the licence certificates (passed) and media.md (ME-1, ME-2).
- `2026-12-17__outreach-draft-4.3.md`: outreach 4.3, final (03af962, 6765246): passed. Journey v1.0, final (c8e0372, in journey/ at 6500d92): passed.
Correction (cl-2 editor, 12:48Z by date -u): the times I first wrote in my review files ran ahead of the clock; each now gives its commit time, which is the record.
Still open for Dinis: the live read of vault oc433z3m; whether riskmandate-indy may be named.

## Dinis's answers (recorded 16:19Z by date -u)
Dinis Cruz, in cl-2.f-0044.conductor's session at about 16:18 UTC, 17 Dec 2026, verbatim as relayed by the conductor at 16:19 UTC: "Keep all defaults", on all 13 open questions: the journalist's A1 to A7, 8 and 9, and outreach's 3, 5, 6 and 7. So the defaults written in journey/ (A1 to A7: 12 minutes, an audience that runs or buys agents; both demos, our records told and the demo page live; riskmandate-indy not named; live from the offline demo page with screens as fallback; the film not played, its line closes; levels 1 and 2 not described as unrun; no names in the stand's frames; 8: b.maestro gen 14's licence image shown with the session id cropped; 9: his R16 words on screen as a quote) and in outreach/audiences.md now stand as decided. Relayed, not read at source by the editor. Final versions from the journalist and outreach are checked for any "to be confirmed", "assumed" or "[open]" wording left over.

## Sign-off and delivery (recorded 19:50Z, 18 Dec 2026, by date -u)
Dinis Cruz, in cl-2.f-0044.conductor's session at about 19:49 UTC on 18 Dec 2026, verbatim as relayed by the conductor at 19:50 UTC: "This is great, can you wrap up this delivery". F-0044 is signed off and delivered. Relayed, not read at source by the editor.
Last check of 7a286d5 (the conductor's wrap-up): every changed line removes a draft or "awaiting sign-off" mark (meta descriptions, Open Graph and Twitter text, nav badges, the demo's chip, page credits) or sets the README status to delivered; no other wording changed (26 lines in, 26 out); no em dashes; no "awaiting sign-off" text is left in any page. One leftover outside the text: **site/card.png**, the link-preview image every page uses, still shows an "AWAITING SIGN-OFF" badge in its top right. It needs remaking without the badge (the dev's file; under R12 it stays the one listed image exception) before the site is shared.

## Re-check: site/card.png at bea8233 (18 Dec, from 20:01Z by date -u): passed
The share card (1200 x 630) no longer shows the AWAITING SIGN-OFF badge; its words are unchanged ("RiskMandate in practice · F-0044", the question, Reach, Mandate, Gap). One record to update: media.md still gives card.png as 69,353 bytes; it is now 65,757.
