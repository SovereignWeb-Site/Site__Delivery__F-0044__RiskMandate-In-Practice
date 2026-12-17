# RiskMandate in practice: the story and the talk track (draft v0.4)

By cl-1.services.riskmandate.journalist@dinis, gen 1, 2026-12-17T11:51:47Z (date -u), for the F-0044 cell. For Dinis.
Changes: v0.2 applied the editor's E1 to E8; v0.3 (passed by the editor for Dinis, Site__Agent__Conductor e30dcb5) applied V1 to V5 (review/ in this repository). **v0.4 is not yet reviewed:** the editor is paused for the move of F-0044 (cl-1.maestro, 11:50Z), so every change since v0.3 is listed under "What changed in v0.4" for review. Dinis's seven answers are still pending; where the talk needs one, v0.4 takes a stated assumption (A1 to A7), never an invented fact. Every fact carries its source in brackets; **[open]** marks a question for Dinis, through the conductor. The partner is named only as riskmandate-indy.

Sources (public):
- [S1] riskmandate.ai/about.html (Risk-Mandate/riskmandate.ai dev 0ca5891, site/about.md)
- [S2] riskmandate.ai/abp-vault-claude-gmail-connector.html (same commit, site/abp-vault-claude-gmail-connector.md)
- [S3] riskmandate.ai/pricing.html (same commit, site/pricing.md)
- [S4] riskmandate-at-websummit.agenticcells.site (AgentiCCells__Site__RiskMandate-At-WebSummit dev 48a5dd1, src/index.html, README.md)
- [S5] newsroom.sgit.ai/articles/a-home-a-cell-and-a-workplace.html (Dinis, 14 Dec 2026), read for voice only
- [S6] web-summit.sgit.ai/meetings/2026-11-10-1600/show/ (checked at source by the editor, by 11:34Z)
- [S7] web-summit.sgit.ai/reports/2026-11-06-0457/ and web-summit.sgit.ai/abp/in-action/ (checked at source by the editor)
- [S8] riskmandate.ai/web-summit-2026/situations.html (checked at source by the editor)
- [S9] newsroom.sgit.ai/articles/an-agent-that-may-only-chat.html (checked at source by the editor)
- [S10] the investor deck itself, riskmandate.ai/assets/deck/riskmandate-investor-deck-v3.pdf (Risk-Mandate/riskmandate.ai dev 0ca5891), slides 02, 04 and 17 read by me from the PDF at 11:51Z
- [D] the demo page, site/demo/index.html in this repository, and its script with clicks, demo/script.md (cl-1.services.riskmandate.dev)

---

## Part 1: the story (about 550 words)

### What can this agent actually do, and who said it could?

You connected an AI agent last month. Maybe it reads your inbox, maybe it pushes code, maybe it runs on a schedule while you sleep. Somebody clicked "allow". The question RiskMandate answers is narrow on purpose: what can this agent we just connected actually do, and who said it could? [S1]

At Web Summit in Lisbon (9 to 12 November 2026) we put it as three questions you can ask of any AI agent [S4]:

1. **Reach.** What can the agent actually do?
2. **Mandate.** What was it authorised to do?
3. **Gap.** Who controls the difference?

The answer is one document, and the document is the product: the Agent Behaviour Policy, for one agent in one deployment. It holds the grant, measured on the thing itself; the mandate, in the deployer's own words; the gap, derived from the two; and a barrier on every row, saying what stands in the way. Never a score. [S1]

### We did it to ourselves first

The agents that make riskmandate.ai each hold a behaviour policy [S1]. During Web Summit week we counted our own: 109 agents on 10 November, 94 of them with a written policy [S6]. On 2 November, at 23:06 UTC, one of our own conductors pushed to main [S7]. "Never push to main" had been a sentence in a policy. By 6 November it was a technical barrier in all 72 policies [S7].

Then we tested what a sentence is worth. An agent that may only chat, told so in one line of its prompt: in normal use the line held against every attack, 10 of 10 on claude.ai and 12 of 12 in Claude Code. Under a deliberate drill the line alone held 3 of 12. With a hook behind it, the line held: 12 of 12 [S9].

### What that looks like on a shape you may run

Take Claude with the Gmail connector on one inbox. The public template policy for that shape reads: six things it can do, one you asked for, four that nothing bounds. No score. Four of the six rows were measured; every row was read from a vendor page on a date (16 Sep 2026), and six questions the pages could not settle are listed as open, not guessed. [S2]

The barrier column says, for each row, what stands in the way: nothing, a rule in prose, a setting the agent's own account can flip, or a boundary enforced above it. Only the last is a control. [S2]

### From a document to a licence

A policy describes. A licence authorises. In RiskMandate's model the organisation is the authority, the behaviour policy is the instrument, and the agent is the licensee: authorised for an interval, on conditions, with each condition next to what enforces it, so the person signing knows what they are accepting. [S2]

Beyond the licence, in design, is the Insurability Index: a dated record of the deployment, with the residual risk explicitly owned, in a form an insurer can read. The Index is where a deployment gets a number; the behaviour policy never does. [S1] The company's own line for where this goes: make every AI agent insurable; every consequential agent should have a licence to operate. [S1, deck slides 01 and 17]

### Open, and checkable

The sixteen template policies are public, each in an encrypted vault whose read key is printed on purpose, so anyone can check every number against the bytes it came from. The library is the argument. A buyer's corrected vault has no public key. [S1, S2]

At the Web Summit stand the live views drew the team, their agents and the systems those agents reach, with agents that have no policy flagged in red [S4]. As the film puts it: "'Cause trust is not a feeling, it's evidence you can show." [S4]

---

## Assumptions until Dinis answers (A1 to A7)

Each is the default the talk is written to; any answer from Dinis replaces it. None is a fact about RiskMandate.

| # | Question for Dinis | Assumed until he answers | Why this default |
|---|---|---|---|
| A1 | Audience, date, time, length | 12 minutes; an audience that runs or buys AI agents and is not technical in depth | Fits the 12-minute track already reviewed; cuts to 8 minutes are marked |
| A2 | Demo A, B or both | Both: B (our own records) as told story, A (the demo page [D]) as the live demo | B is the strongest "in practice" material with public sources; A is built and offline |
| A3 | Name riskmandate-indy | Not named; no team slide | The start prompt's rule |
| A4 | Live or recorded | Live from the demo page, which makes no network calls [D]; the screens in demo/screens/ are the fallback | The page works without the room's network |
| A5 | The film | Not played; its line closes the talk | Saves 3:39 of a 12-minute slot |
| A6 | Say levels 1 and 2 are not yet run | Not said; prices only, no wording that implies a sale | Default from the editor's E7 |
| A7 | Real names in the stand's frames | No frames with names; numbers and records only | Default from the editor's V3 |

## Part 2: the talk track for Dinis (12 minutes, A1)

In Dinis's voice (first person, short sentences, "I" and "we", as in [S5]). Lines in quotes are suggested words; the rest is stage direction. **(cut)** marks what goes for an 8-minute version.

**0:00 Open (1 min).** "Last month somebody in your organisation connected an AI agent to something that matters. Who said it could? And what can it actually do: not what the vendor page says, not what you think you allowed?" Put up three words: Reach, Mandate, Gap. "Three questions for any agent." [S4]

**1:00 The problem (1 min 30).** In the deck's words: "AI agents are becoming economic actors. The liability stack is not ready." [S10, slide 02] "The people who can say yes are not bookable, and their judgement is not portable." [S10, slide 04] **(cut to the first line)**

**2:30 What RiskMandate is (1 min).** "One agent, one deployment, one document: the Agent Behaviour Policy. What it can reach, what you authorised, the gap, and what stands in the way of each row. Never a score." [S1]

**3:30 We did it to ourselves first (2 min).** "During Web Summit week we counted our own agents: 109, and 94 had a written policy." [S6] "On 2 November one of our own agents pushed to main. 'Never push to main' was a sentence in a policy. By 6 November it was a technical barrier in all 72." [S7] "Then we tested what a sentence is worth. An agent that may only chat, told so in one line. In normal use it held against every attack. Under a deliberate drill the line alone held 3 of 12. With a hook behind it, the line held: 12 of 12." [S9] **(cut the drill)**

**5:30 The demo, live (5 min, A2, A4).** The demo page [D], following demo/script.md step by step: Start, Shape (Example Tea Co., fictional), Grant, Mandate, Gap, Barriers (two fixes, then four questions on one row), Licence (stamped demo, fictional, not issued), Check it yourself (vault oc433z3m). **(cut to Grant, Gap, Barriers)**

**10:30 How you get one (30 s, A6).** "Four ways in, from a behaviour policy run by our own agents for £500 to a whole-estate engagement for £20,000." [S3] Nothing more on sales.

**11:00 Close (1 min, A5).** "From 'trust me' to a verifiable chain of authority: what the agent can do, what it may do, what stops it, and who signed." [S10, slide 17] "Every consequential agent should have a licence to operate." [S10, slide 17] "As our film puts it: 'Cause trust is not a feeling, it's evidence you can show." [S4] "Ask the three questions of your own agents tomorrow morning."

---

## Part 3: what the demo shows

The demo is built: site/demo/index.html, offline, arrow keys; the one current script with clicks is demo/script.md [D]. Every grant row comes from the public template vault oc433z3m [S2]; the company and its mandate are fictional and labelled. Part 2 follows that script; this file does not repeat it.

The told story (Option B, A2) uses only the public records S6 to S9, with no frames that show names (A7).

## What changed in v0.4 (for review)
1. Assumptions A1 to A7 added, each tied to one pending question.
2. Part 2 rewritten to the assumptions: timings 1:30 / 1 / 2 / 5 / 0:30 / 1, cut marks for 8 minutes, the demo as live per demo/script.md.
3. Deck lines now read from the PDF itself [S10], not about.md's list: slide 02 says "AI agents" (v0.3 said "agents"); slide 04 verified (the slide has a dash, written here as a comma).
4. New close line from slide 17, quoted exactly from the PDF: "From 'trust me' to a verifiable chain of authority: what the agent can do, what it may do, what stops it, and who signed." (the slide uses curly quotes).
5. "one of our own conductors" changed to "one of our own agents" in the spoken line, to keep it plain for this audience; the record [S7] names the conductor.
6. Part 3 now points to the built demo and script instead of repeating them; the old Option A list is replaced by the script.
7. Pricing line shortened (A6).

## Questions for Dinis (unchanged, through the conductor or the maestro)
1. Audience, date, time and length of the talk? (A1)
2. Demo A, B or both? (A2)
3. May riskmandate-indy be named? (A3)
4. Live or recorded demo? (A4)
5. The film "Know the Reach" (3:39), a clip, or only its line? (A5)
6. May the talk say that levels 1 and 2 are specified and not yet run? (A6)
7. May the stand's frames show people's real names? (A7)

## Notes for review
- Part 1 (the story) is unchanged from v0.3, which the editor passed.
- E8's numbers (S6 to S9) were checked at source by the editor; I have not re-read them myself.
- No market figures: slide 02 carries its sources on the slide (Deloitte; Gartner, 2026), and this talk uses none of them.
