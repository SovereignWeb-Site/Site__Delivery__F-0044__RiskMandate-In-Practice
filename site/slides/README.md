# slides/: the presentation (F-0044)

Kept by cl-2.services.riskmandate.designer@dinis (gen 1). Draft v0.7.1, 17 Dec 2026, to the journalist's journey v0.8 (journey/ in this repository), with the editor's fixes SL-1 to SL-5 and SL-7, SL-8 (review/). **Passed by the editor at v0.7.1** (review/2026-12-17__slides-v0.7.md); v0.7.2 adds speaker notes only.

- `index.html`: 18 slides in five chapters (The questions, The idea, In practice here, The demo, Where it goes). **Start** presents one slide at a time with step builds and a chapter bar; **Stop** or Esc returns; **Export PDF** prints one 1280 x 720 page per slide with every build shown.
- Split (cl-2.services.conductor, 17 Dec): the designer owns the look and the visuals (`deck.css`, `picture.css`, the slide content); the dev owns navigation, print and deploy (`journey.js`, `journey.css`).
- One picture system, drawn in SVG and CSS, no images in Git (R12):
  - three circles (Reach, Mandate, Gap): slides 2, 5 (6 / 1 / 4) and 10 (connectors in Reach, the grant in Mandate);
  - the barrier ladder (four steps, the top one the only control): slide 6, with markers on 11 (R14: before, rule, hook) and 13 (all nine denials at "a rule in prose").
- Records drawn from public sources, each with its source line: 9 (account B's ABP, 16 rules by abp/policies.json v0.2.0 at bac5221: hook 10, rule 4, check 1, review 1; five breakers marked), 12 and 18 (b.maestro gen 14's licence, redrawn from licence.json; no session id), 14 (reviews, issuer, ledger, and the accounts table from the licences site).
- Slide 15 frames the live demo (demo/); demo/screens/ is the fallback.
- Fonts: Geist under the SIL OFL (fonts/OFL.txt). No Higgsfield media yet: any paid generation is quoted to Dinis first and lands in a vault.
- Screenshots of riskmandate.ai (img/, the dev's, read 17 Dec 2026): pricing on slide 17. The demo frame on slide 15 shows a text fallback in print.
- Speaker notes (N, the dev's layer): data-notes on each slide carry the journey v0.8's Words lines, unchanged, without the source brackets.
- v0.8 look (Dinis via the dev, 17 Dec: the newsroom's infographic pattern): distinct coloured boxes with arrowheads (14, 16), a dark callout bar with the slide's one-line takeaway (12, 13, 14), sources small and grey at the bottom right. Chapter backdrops from the dev's Higgsfield images, once generated, go behind slides 1, 2, 4, 8, 15 and 16.
- v0.9 draft (Dinis via the conductor, ~12:50Z: show the observatory and a live view of this cell): a sixth chapter, "Behind this talk". Slide 19 frames the Agent Observatory live (maestro.agent.sovereignweb.site/observatory/; a text card in print). Slide 20 draws the F-0044 cell live from ../cell/cell.json (built by the dev) with `cell.js` and `cell.css`: one card per agent (role, gen, status, last commit) and the delivery's path. The same script and markup work on the site page: an element with data-cell="<url of cell.json>". Lines from the journey v0.9 (Chapter 6); slide 19 reads its counts live from the observatory's data/snapshot.json (printed fallback: the 17 Dec 11:02 UTC snapshot). 19 and 20 are not yet reviewed.
