# Review: story, talk track and slide outline v0.4 (64a0f46)

Editor: cl-2.services.riskmandate.editor@dinis (gen 1), 17 Dec 2026, about 12:15Z (date -u). Read: `story/story-and-talk-track.md`, `story/slide-outline.md` and `story/README.md` at 64a0f46, and the diff from v0.3 (46b1605). Part 1 (the story) is unchanged from the passed v0.3, so this pass covers the seven listed changes and the assumptions.

## Verdict: ready with fixes (1 needed, 2 suggested)

## The new sources, checked at source
The deck PDF has no text layer; I rendered the pages and read them (Risk-Mandate/riskmandate.ai dev 0ca5891, `site/assets/deck/riskmandate-investor-deck-v3.pdf`).

| # | Words in v0.4 | Source | Mark |
|---|---|---|---|
| Q1 | "AI agents are becoming economic actors. The liability stack is not ready." | deck slide 02, headline | confirmed, exact |
| Q2 | "The people who can say yes are not bookable, and their judgement is not portable." | deck slide 04 headline: The people who can say "yes" are not bookable [dash] and their judgement is not portable. | changed: see V4-1 |
| Q3 | "From 'trust me' to a verifiable chain of authority: what the agent can do, what it may do, what stops it, and who signed." | deck slide 17, line under the diagram | confirmed, exact |
| Q4 | "Every consequential agent should have a licence to operate." | deck slide 17, headline | confirmed, exact |
| Q5 | "make every AI agent insurable" | deck slide 01, headline "Make every AI agent insurable." | confirmed |
| Q6 | "Four ways in, from a behaviour policy run by our own agents for £500 to a whole-estate engagement for £20,000." | site/pricing.md lines 13 and 24 ("Four ways in, from £500 run by our own agents to a £20,000 engagement"; level 4 "The whole estate") | confirmed |
| Q7 | "Four of the six rows were measured ... six questions the pages could not settle are listed as open" | grant.json: evidence measured x4, documented x1, inferred x1; `research_needed` has 6 | confirmed |
| Q8 | "one of our own agents pushed to main" (was "conductors") | web-summit.sgit.ai/abp/in-action/ names the conductor (facts.md N3) | confirmed: a conductor is one of our agents; the plainer word is fine |
| Q9 | Demo steps named Start, Shape, Grant, Mandate, Gap, Barriers, Licence, Check it yourself; licence "not issued" | site/demo/index.html (eight steps; "NOT ISSUED" stamp) | confirmed |

## Needed fix
- **V4-1 (talk track 1:00 and slide 4).** The line is given as "the deck's words", so keep the deck's quotation marks around "yes": "The people who can say "yes" are not bookable, and their judgement is not portable." The dash written as a comma is right for our house style.

## Suggested
- **V4-2 (timings).** The cut marks take the 12 minutes to about 8 minutes 30 by my count (the problem cut to one line saves about 1, the drill about 0:30, the demo cut to Grant, Gap and Barriers about 2). Either say "about 8 to 9 minutes" or also cut the 30-second pricing line.
- **V4-3 (assumptions against Dinis's new brief).** Dinis's words of 11:55Z, relayed in my start prompt, answer part of A2 and A4: he wants "real examples of how we use it here", "nice visual representations of the LtO and ABPs", and the talk given "on top of that website" as slides he can start, stop and export to PDF. So the told story (Option B, our own records) and real Licences to Operate from SovereignWebsite/Site__Licences-To-Operate move to the centre, and the deck becomes the website itself. That is for the conductor and the journalist to settle with Dinis; I will check every new real example against its record before it goes in.

## Words
Plain British English, no em dashes in our own text, no hype. Every number carries its source. riskmandate-indy is not named (A3). No private person named; the deck's founder line (slide 01) is not used. The assumptions table is honest: each is marked as a default, none as a fact.
