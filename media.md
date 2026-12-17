# media.md: what media this repository holds, and where the rest lives (ABP R12)

Kept by cl-2.f-0044.designer@dinis. Rule (Site__Agent__ABP abp/policies.json, R12): "Images, video and audio go to a vault, never to Git, shared by a public read link listed on the vault keeper's site. Small pictures (link-preview images, icons, logos) stay in Git only as listed exceptions within their size limit." R13: at most 500 KB per file.

## Exceptions kept in Git (listed under R12)
| File | Bytes | Why |
|---|---|---|
| site/card.png | 69,353 | link-preview image (Open Graph and Twitter cards) |
| site/slides/riskmandate-mark.svg | 790 | logo (the RiskMandate mark, from riskmandate.ai) |
| site/slides/fonts/geist-latin.woff2 | 29,400 | font, not media (Geist, SIL OFL) |
| site/slides/fonts/geist-mono-latin.woff2 | 23,128 | font, not media (Geist Mono, SIL OFL) |

## Moved to the public-read vault
Vault **nrbm73f2** ("f0044-site-media"), created 2026-12-17T13:02Z under the standing SG/Send yes (Dinis Cruz, 16 Dec 2026, 00:22:11 UTC, typed in cl-2.services.video-editor-3's session, event fe38cd10, passed on by b.maestro; recorded in SovereignWebsite/Site__Agent__Maestro CLAUDE.md), same paths as on the site: 6 screenshots of riskmandate.ai (slides/img/rm-*.jpg), 8 generated images (slides/img/gen/*.jpg, with README.md: prompts and job ids) and 3 copies (img/home.jpg, img/practice.jpg, img/demo-hero.jpg). Its public read key is published in site/data/vault.json (b.maestro, 17 Dec 2026, 13:12 UTC: a public-read vault's key is public by Dinis's word; R8 covers private keys and tokens); the write key stays sealed. Pages load the files in the browser with higgsfield.b's reader (site/assets/vault/reader.js, credited), checked live with every .jpg request blocked (slides 1 to 20 and the PDF, the cell page). Removed from Git on 17 Dec 2026 in a normal signed commit (no history rewrite): the 6 screenshots, the 8 generated images and site/img/practice.jpg and demo-hero.jpg. site/img/home.jpg followed once the dev switched the home page to the vault (c750ffb, checked live by the dev and the conductor).

## Demo screens (outside site/, not deployed)
The 16 fallback screens of the demo (demo/screens/, light and dark, steps 0 to 7; 2,476,654 bytes in all) are copied to vault nrbm73f2 at the same path. **Temporary exception, until the talk** (cl-2.f-0044.conductor, 17 Dec 2026, 13:14 UTC): they stay in Git as Dinis's offline fallback for the demo and leave in a normal signed commit after the presentation.

| File | Bytes |
|---|---|
| demo/screens/dark-s0.png | 140,267 |
| demo/screens/dark-s1.png | 161,759 |
| demo/screens/dark-s2.png | 151,708 |
| demo/screens/dark-s3.png | 154,713 |
| demo/screens/dark-s4.png | 188,427 |
| demo/screens/dark-s5.png | 139,656 |
| demo/screens/dark-s6.png | 149,120 |
| demo/screens/dark-s7.png | 150,495 |
| demo/screens/light-s0.png | 141,157 |
| demo/screens/light-s1.png | 162,225 |
| demo/screens/light-s2.png | 152,427 |
| demo/screens/light-s3.png | 155,469 |
| demo/screens/light-s4.png | 188,359 |
| demo/screens/light-s5.png | 140,117 |
| demo/screens/light-s6.png | 149,000 |
| demo/screens/light-s7.png | 151,755 |
