# AI Operator Engine Playbook Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build 15 assets (5 landing pages + 3 Notion templates + 2 Canva PDFs) for a 5-day lead-magnet email sequence for the Build With AI brand.

**Architecture:** Each email CTA links to a minimal dark/gold HTML landing page hosted on the Build With AI domain. Landing pages link out to either a Notion template (days 1, 3, 5) or a direct PDF download (days 2, 4). Notion content source files and PDF content source files are written as markdown first, then used as the source of truth when building in Notion and Canva.

**Tech Stack:** HTML/CSS (landing pages), Google Fonts (Bebas Neue), Notion (worksheet templates), Canva (PDFs and Notion cover images)

---

## File Structure

```
landing-pages/
  styles.css                        ← shared styles for all 5 pages
  signal-stack/index.html           ← Day 1 landing page
  content-engine/index.html         ← Day 2 landing page
  speed-to-lead/index.html          ← Day 3 landing page
  command-center/index.html         ← Day 4 landing page
  profit-first/index.html           ← Day 5 landing page

notion-content/
  01-signal-stack.md                ← complete content for Notion template 1
  03-speed-to-lead.md               ← complete content for Notion template 3
  05-profit-first.md                ← complete content for Notion template 5

pdf-content/
  02-content-engine-blueprint.md    ← complete copy for Canva PDF 2
  04-command-center-setup-guide.md  ← complete copy for Canva PDF 4
```

---

## Task 1: Shared Landing Page Styles

**Files:**
- Create: `landing-pages/styles.css`

- [ ] **Step 1: Create the shared CSS file**

```css
/* landing-pages/styles.css */
@import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&display=swap');

:root {
  --bg: #0d0d0d;
  --gold: #9a7c3a;
  --headline: #f0e6c8;
  --body: #aaaaaa;
  --border: #2a2a2a;
}

*, *::before, *::after { margin: 0; padding: 0; box-sizing: border-box; }

body {
  background: var(--bg);
  color: var(--body);
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  padding: 40px 24px 60px;
}

main {
  display: flex;
  flex-direction: column;
  align-items: center;
}

.eyebrow {
  color: var(--gold);
  font-size: 11px;
  letter-spacing: 4px;
  font-weight: 700;
  text-transform: uppercase;
  margin-bottom: 24px;
  font-family: -apple-system, BlinkMacSystemFont, sans-serif;
}

.title {
  font-family: 'Bebas Neue', sans-serif;
  font-size: clamp(42px, 9vw, 76px);
  color: var(--headline);
  letter-spacing: 3px;
  line-height: 1.0;
  margin-bottom: 32px;
}

.divider {
  width: 40px;
  height: 1px;
  background: var(--gold);
  margin: 0 auto 32px;
}

.cta-btn {
  display: inline-block;
  background: var(--gold);
  color: #0d0d0d;
  font-size: 11px;
  font-weight: 800;
  letter-spacing: 2px;
  text-transform: uppercase;
  padding: 14px 36px;
  text-decoration: none;
  cursor: pointer;
  transition: opacity 0.15s ease;
}

.cta-btn:hover {
  opacity: 0.82;
}

.brand-footer {
  position: fixed;
  bottom: 20px;
  left: 50%;
  transform: translateX(-50%);
  color: #333;
  font-size: 9px;
  letter-spacing: 3px;
  text-transform: uppercase;
  white-space: nowrap;
}
```

- [ ] **Step 2: Open `landing-pages/styles.css` in a browser preview to confirm Bebas Neue loads and colour variables are valid**

Open any HTML file referencing this stylesheet. You should see the gold `#9a7c3a` and near-black `#0d0d0d`. If Bebas Neue doesn't load (e.g. offline), it falls back to sans-serif — that's acceptable.

- [ ] **Step 3: Commit**

```bash
git add landing-pages/styles.css
git commit -m "feat: add shared landing page styles (Build With AI dark/gold brand)"
```

---

## Task 2: Day 1 Landing Page — Signal Stack Worksheet

**Files:**
- Create: `landing-pages/signal-stack/index.html`

- [ ] **Step 1: Create the HTML file**

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Signal Stack Worksheet — Build With AI</title>
  <link rel="stylesheet" href="../styles.css">
</head>
<body>
  <main>
    <p class="eyebrow">Day 1 &middot; Intelligence &middot; Build With AI</p>
    <h1 class="title">Signal Stack<br>Worksheet</h1>
    <div class="divider"></div>
    <a href="NOTION_URL_DAY1" class="cta-btn">Open Worksheet &rarr;</a>
  </main>
  <span class="brand-footer">Build With AI</span>
</body>
</html>
```

> Note: `NOTION_URL_DAY1` is a placeholder. Replace with the real Notion share link in Task 11.

- [ ] **Step 2: Open `landing-pages/signal-stack/index.html` in a browser and verify**

Check:
- Background is near-black
- Eyebrow is gold, small, letter-spaced
- Title is large, cream/off-white, Bebas Neue
- Gold divider line is visible
- Gold CTA button is present
- "BUILD WITH AI" footer is pinned to bottom

- [ ] **Step 3: Commit**

```bash
git add landing-pages/signal-stack/index.html
git commit -m "feat: add Day 1 landing page (Signal Stack Worksheet)"
```

---

## Task 3: Days 2–5 Landing Pages

**Files:**
- Create: `landing-pages/content-engine/index.html`
- Create: `landing-pages/speed-to-lead/index.html`
- Create: `landing-pages/command-center/index.html`
- Create: `landing-pages/profit-first/index.html`

- [ ] **Step 1: Create Day 2 — Content Engine Blueprint**

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Content Engine Blueprint — Build With AI</title>
  <link rel="stylesheet" href="../styles.css">
</head>
<body>
  <main>
    <p class="eyebrow">Day 2 &middot; Marketing &middot; Build With AI</p>
    <h1 class="title">Content Engine<br>Blueprint</h1>
    <div class="divider"></div>
    <a href="PDF_URL_DAY2" class="cta-btn" download>Download Now &rarr;</a>
  </main>
  <span class="brand-footer">Build With AI</span>
</body>
</html>
```

- [ ] **Step 2: Create Day 3 — Speed-to-Lead Worksheet**

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Speed-to-Lead Worksheet — Build With AI</title>
  <link rel="stylesheet" href="../styles.css">
</head>
<body>
  <main>
    <p class="eyebrow">Day 3 &middot; Sales &middot; Build With AI</p>
    <h1 class="title">Speed-to-Lead<br>Worksheet</h1>
    <div class="divider"></div>
    <a href="NOTION_URL_DAY3" class="cta-btn">Open Worksheet &rarr;</a>
  </main>
  <span class="brand-footer">Build With AI</span>
</body>
</html>
```

- [ ] **Step 3: Create Day 4 — Command Center Setup Guide**

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Command Center Setup Guide — Build With AI</title>
  <link rel="stylesheet" href="../styles.css">
</head>
<body>
  <main>
    <p class="eyebrow">Day 4 &middot; Operations &middot; Build With AI</p>
    <h1 class="title">Command Center<br>Setup Guide</h1>
    <div class="divider"></div>
    <a href="PDF_URL_DAY4" class="cta-btn" download>Download Now &rarr;</a>
  </main>
  <span class="brand-footer">Build With AI</span>
</body>
</html>
```

- [ ] **Step 4: Create Day 5 — Profit First Setup Worksheet**

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Profit First Setup Worksheet — Build With AI</title>
  <link rel="stylesheet" href="../styles.css">
</head>
<body>
  <main>
    <p class="eyebrow">Day 5 &middot; Finance &middot; Build With AI</p>
    <h1 class="title">Profit First<br>Setup Worksheet</h1>
    <div class="divider"></div>
    <a href="NOTION_URL_DAY5" class="cta-btn">Open Worksheet &rarr;</a>
  </main>
  <span class="brand-footer">Build With AI</span>
</body>
</html>
```

- [ ] **Step 5: Open each page in a browser. Confirm all four render correctly — same visual style as Day 1, correct text for each day.**

- [ ] **Step 6: Commit**

```bash
git add landing-pages/content-engine/index.html \
        landing-pages/speed-to-lead/index.html \
        landing-pages/command-center/index.html \
        landing-pages/profit-first/index.html
git commit -m "feat: add Days 2–5 landing pages"
```

---

## Task 4: Notion Content Source — Worksheet 1 (Signal Stack)

**Files:**
- Create: `notion-content/01-signal-stack.md`

This file is the complete source of truth for building the Notion page. Copy each section verbatim into Notion.

- [ ] **Step 1: Create the content source file**

```markdown
# Signal Stack Worksheet
> Day 1 · Intelligence · AI Operator Engine Playbook
> Reader effort: ~1 afternoon

---

## What this worksheet does

You're going to map the intelligence layer of your business. By the end of this worksheet you'll have 3–5 signal sources locked in, a list of trigger events to watch, and a working template for your weekly brief — the document that keeps you ahead of your market without doom-scrolling.

---

## Section 1: Your Signal Sources

Pick 3–5 sources. Choose sources your buyers already pay attention to — that's where the signal is.

| Source Name | URL | Why It Matters to Your Market | Check Cadence |
|---|---|---|---|
| | | | |
| | | | |
| | | | |
| | | | |
| | | | |

---

## Section 2: Trigger Events to Watch

A trigger event is something that happens in your market that signals a buying window or a positioning opportunity. Examples: a competitor raises prices, a new AI model drops, a regulation changes, a major player gets acquired.

| Event Type | What It Signals | How You Respond |
|---|---|---|
| Competitor pricing change | Buying window for dissatisfied customers | Publish a comparison post, reach out to their audience |
| New AI model release | Market is paying attention to AI capabilities | Create positioning content around your use case |
| Industry regulation | Compliance anxiety = demand for guidance | Write an explainer and promote to email list |
| | | |
| | | |
| | | |

---

## Section 3: Weekly Brief Output Template

Copy this template into your Cowork skill output spec. Your AI fills this in each week — you review and act.

---

**WEEKLY INTELLIGENCE BRIEF — [WEEK OF DATE]**

**[SOURCE NAME 1]**
Summary: [Key finding from this source this week]
Action item: [What this means for you, if anything]
Source: [Link to the specific article/post/item]

**[SOURCE NAME 2]**
Summary:
Action item:
Source:

**[SOURCE NAME 3]**
Summary:
Action item:
Source:

---

**Cross-source takeaways this week:**
- [Pattern or theme you noticed across multiple sources]
- [Second pattern, if any]

**Priority action item:**
[The one thing you're going to do as a result of this brief]

---

## Section 4: Build This Skill in Cowork

Follow these steps to turn this worksheet into a running Cowork skill.

1. Open Cowork and create a new skill called **Weekly Intelligence Brief**
2. Set the **Input** to: a list of your signal source URLs (paste from Section 1 above)
3. Set the **Process** to: "Visit each source URL, identify the 1–2 most significant developments from the past 7 days, check whether any of my trigger events have occurred (list trigger events), note the source link for every finding"
4. Set the **Output** to: paste the Weekly Brief Output Template from Section 3 above
5. Run the skill once manually to verify the output format
6. Schedule it to run every Monday morning

---

## Section 5: First-Month Verification Checklist

Run this check on the first 4 briefs your skill produces.

- [ ] Brief 1: Pick 3 claims at random. Open the source links. Do the claims match what the source actually says?
- [ ] Brief 2: Pick 3 claims at random. Verify against source.
- [ ] Brief 3: Pick 3 claims at random. Verify against source.
- [ ] Brief 4: Pick 3 claims at random. Verify against source.
- [ ] All verified claims are accurate → skill is trusted. Move to reviewing output only (no verification needed unless something looks off).

---

*Ready? Go build this skill in Cowork →*
```

- [ ] **Step 2: Commit**

```bash
git add notion-content/01-signal-stack.md
git commit -m "feat: add Notion content source for Worksheet 1 (Signal Stack)"
```

---

## Task 5: Notion Content Source — Worksheet 3 (Speed-to-Lead)

**Files:**
- Create: `notion-content/03-speed-to-lead.md`

- [ ] **Step 1: Create the content source file**

```markdown
# Speed-to-Lead Worksheet
> Day 3 · Sales · AI Operator Engine Playbook
> Reader effort: ~2 hours

---

## What this worksheet does

Speed-to-lead is the single highest-leverage sales activity for most service businesses. Research consistently shows that responding within 5 minutes of a lead making contact increases your odds of qualifying them by 21×. This worksheet helps you build a skill that responds the moment a lead comes in — and follows up automatically if they go quiet.

---

## Section 1: Choose Your Channel

Where do your leads first make contact? Check every channel that applies, then star the one that drives the most volume.

- [ ] Contact form (website)
- [ ] Email inbox
- [ ] LinkedIn DMs
- [ ] Voicemail / missed call
- [ ] Other: _______________

**Primary channel I'm building this skill for:**
_______________

**Why I chose this one:**
_______________

---

## Section 2: Skill Structure

Define your skill before you build it. Fill in each cell.

| | Your Answer |
|---|---|
| **Input** | What triggers the skill? (e.g. "A new contact form submission with the lead's name, company, and message") |
| **Process** | What does the skill do? (e.g. "Read the lead's message, identify their stated problem, draft a reply that acknowledges their question, answers it if possible, and proposes a next step") |
| **Output** | What does the skill produce? (e.g. "A ready-to-send reply in my voice, under 150 words, with a clear next step and no generic filler phrases") |

---

## Section 3: 5-Touch Cadence Templates

Pre-written copy for each touch. Replace every [bracketed placeholder] with your own details before pasting into your skill.

---

**TOUCH 1 — Minute 0 (Immediate auto-reply)**

> Subject: Got your message

Hi [First Name],

Thanks for reaching out — I got your message and I'm looking at it now.

I'll have a proper response to you within [timeframe, e.g. "a few hours" / "by end of day"].

— [Your Name]

---

**TOUCH 2 — Day 1 (First follow-up)**

> Subject: Re: [original subject or "Your enquiry"]

Hi [First Name],

Following up on my note from yesterday. [One sentence answering their question or stating the next step, e.g. "Here's the answer to what you asked about X: …" or "The best next step is a quick 20-minute call — here's my link: [link]".]

Let me know if you have questions.

— [Your Name]

---

**TOUCH 3 — Day 3 (Second follow-up)**

> Subject: Quick check-in

Hi [First Name],

Just wanted to make sure my last message landed okay. [One sentence restatement of the value or next step.]

Worth a quick reply?

— [Your Name]

---

**TOUCH 4 — Day 7 (Soft out)**

> Subject: Still here if useful

Hi [First Name],

I don't want to keep pinging you if the timing's off — completely understand if things are busy.

If you'd like to revisit [topic / what they enquired about] when it's a better time, just reply to this and we'll pick it up.

— [Your Name]

---

**TOUCH 5 — Day 14 (Final note)**

> Subject: Closing the loop

Hi [First Name],

Last note from me on this one. If you'd like to explore [topic] down the road, just reply to any of these emails and I'll be here.

Wishing you well either way.

— [Your Name]

---

## Section 4: Reply Verification Checklist

Run this check on the first 10 replies your skill drafts before you set it to send automatically.

- [ ] Reply directly answers the lead's question (not generic filler)
- [ ] Reply doesn't make claims or promises you didn't authorise
- [ ] Reply is in your voice (not robotic, not overly formal)
- [ ] Reply proposes a clear, low-friction next step
- [ ] Reply is under 200 words
- [ ] No spelling errors or broken formatting

Once 10 consecutive replies pass all checks without edits → skill is ready for auto-send.

---

*Ready? Go build this skill in Cowork →*
```

- [ ] **Step 2: Commit**

```bash
git add notion-content/03-speed-to-lead.md
git commit -m "feat: add Notion content source for Worksheet 3 (Speed-to-Lead)"
```

---

## Task 6: Notion Content Source — Worksheet 5 (Profit First Setup)

**Files:**
- Create: `notion-content/05-profit-first.md`

- [ ] **Step 1: Create the content source file**

```markdown
# Profit First Setup Worksheet
> Day 5 · Finance · AI Operator Engine Playbook
> Reader effort: ~30 minutes setup, 20 minutes every month ongoing

---

## What this worksheet does

Profit First (by Mike Michalowicz) is a cash management system that makes profit automatic by allocating percentages of every deposit before you pay expenses. This worksheet walks you through the one-time setup and the ongoing 10/25 cadence.

---

## Section 1: Foundational Five Account Setup

Open these five accounts at your bank (or a second bank for separation). Name them exactly as shown — this makes the system self-explanatory.

- [ ] **INCOME** — all revenue lands here first. Nothing else.
- [ ] **PROFIT** — your quarterly distribution account. Do not touch this.
- [ ] **OWNER'S PAY** — your salary. Transfer to personal on pay day.
- [ ] **TAX** — set aside for quarterly estimated taxes. Never spend on expenses.
- [ ] **OPEX (Operating Expenses)** — pay all bills and vendors from here only.

| Account | Bank | Account Nickname | Account # (last 4) |
|---|---|---|---|
| INCOME | | | |
| PROFIT | | | |
| OWNER'S PAY | | | |
| TAX | | | |
| OPEX | | | |

---

## Section 2: TAPS Percentages by Revenue Tier

Find your current annual revenue tier and use those percentages as your starting allocations. These are target percentages — most businesses start below these and work up over 12–24 months.

| Revenue Tier | Profit % | Owner's Pay % | Tax % | OpEx % |
|---|---|---|---|---|
| Under $250K | 5% | 50% | 15% | 30% |
| $250K – $500K | 10% | 35% | 15% | 40% |
| $500K – $1M | 15% | 20% | 15% | 50% |
| $1M+ | 20% | 10% | 15% | 55% |

**My current revenue tier:** _______________

**My starting allocation percentages:**

| Account | My % |
|---|---|
| PROFIT | |
| OWNER'S PAY | |
| TAX | |
| OPEX | |

---

## Section 3: 10/25 Allocation Cadence

On the 10th and 25th of every month, do one thing: transfer the income sitting in your INCOME account to the other four accounts using your allocation percentages.

**How to do it:**
1. Log into your INCOME account
2. Note the current balance
3. Multiply by each allocation percentage
4. Transfer those exact amounts to PROFIT, OWNER'S PAY, TAX, and OPEX
5. INCOME balance should be $0 (or near it) when done

**My 10/25 calendar reminders:**

| Month | 10th ✓ | 25th ✓ |
|---|---|---|
| January | | |
| February | | |
| March | | |
| April | | |
| May | | |
| June | | |
| July | | |
| August | | |
| September | | |
| October | | |
| November | | |
| December | | |

---

## Section 4: Finance Summary Skill Template

Build this skill in Cowork to generate your monthly finance summary automatically.

| | Your Answer |
|---|---|
| **Input** | "My revenue this month: $[amount]. My TAPS percentages: Profit [%], Owner's Pay [%], Tax [%], OpEx [%]. My actual OpEx spend this month: $[amount]." |
| **Process** | "Calculate the correct allocation for each account, compare actual OpEx spend to the OpEx allocation, flag if spend exceeded allocation, calculate year-to-date profit accumulation" |
| **Output** | "A one-page finance summary: allocation amounts for this month, OpEx variance (over/under), YTD profit banked, one-sentence cash position summary" |

---

## Section 5: Quarterly Profit Distribution Ritual

At the end of each quarter (March 31, June 30, September 30, December 31), distribute 50% of your PROFIT account to yourself. Leave the other 50% as a buffer.

- [ ] Check PROFIT account balance
- [ ] Calculate 50% of balance
- [ ] Transfer 50% to personal account
- [ ] Record the distribution (date + amount) in your bookkeeping software
- [ ] Note the remaining 50% buffer balance
- [ ] Set a calendar reminder for next quarter's distribution

**Quarterly distribution log:**

| Quarter | PROFIT Balance | 50% Distributed | Date |
|---|---|---|---|
| Q1 | | | |
| Q2 | | | |
| Q3 | | | |
| Q4 | | | |

---

*Ready? Go build this skill in Cowork →*
```

- [ ] **Step 2: Commit**

```bash
git add notion-content/05-profit-first.md
git commit -m "feat: add Notion content source for Worksheet 5 (Profit First)"
```

---

## Task 7: PDF Content Source — Content Engine Blueprint

**Files:**
- Create: `pdf-content/02-content-engine-blueprint.md`

This file is the complete copy for every page of the Canva PDF. Build the PDF in Canva using this as your text source.

- [ ] **Step 1: Create the content source file**

```markdown
# Content Engine Blueprint — PDF Copy Source
> Day 2 · Marketing · AI Operator Engine Playbook
> For use when building the Canva PDF

---

## COVER PAGE

Large display text:
CONTENT ENGINE
BLUEPRINT

Subtext: DAY 2 · MARKETING · BUILD WITH AI
Footer: buildwithai.com

---

## PAGE 2: POSITIONING CONTEXT FILE TEMPLATE

Section header: CONTEXT FILE 01 — POSITIONING

What this file does: Your Positioning file tells your AI who you help, what problem you solve, and what makes you different. It's loaded into every piece of content your AI creates. Without it, your AI writes for everyone — which means it writes for no one.

Template:

WHO I SERVE
[Describe your primary client in 1–2 sentences. Include their role, company type, and stage.]

THE PROBLEM I SOLVE
[Describe the core pain your client has before they find you. Be specific. Use their words if you have them.]

MY SOLUTION
[Describe what you do and how it works at a high level — 2–3 sentences max.]

WHAT MAKES ME DIFFERENT
[List 2–3 things that distinguish your approach from competitors or alternatives.]

PROOF
[List 1–3 specific results you've generated for clients. Numbers preferred.]

---

## PAGE 3: BRAND VOICE CONTEXT FILE TEMPLATE

Section header: CONTEXT FILE 02 — BRAND VOICE

What this file does: Your Brand Voice file stops your AI from sounding generic. It defines how you speak so every output sounds like you wrote it.

Template:

MY VOICE IN THREE WORDS
[e.g. "Direct. Practical. Honest."]

HOW I WRITE
[3–5 specific sentences about your writing style. e.g. "I use short sentences. I never use jargon unless my audience uses it first. I write like I'm texting a smart friend, not filing a report."]

PHRASES I USE
[List 3–5 expressions, words, or sentence openers you actually say or write]

PHRASES I NEVER USE
[List 3–5 words or expressions that sound wrong in your voice — e.g. "leverage", "synergy", "I hope this finds you well"]

TONE BY CONTENT TYPE
Blog posts: [e.g. "Educational but opinionated"]
LinkedIn posts: [e.g. "Direct, slightly provocative, no fluff"]
Emails: [e.g. "Conversational, like one colleague to another"]
Proposals: [e.g. "Confident and specific — no hedging"]

---

## PAGE 4: VOICE OF CUSTOMER CONTEXT FILE TEMPLATE

Section header: CONTEXT FILE 03 — VOICE OF CUSTOMER (VOC)

What this file does: VOC quotes are the words your clients use to describe their own problems. When your AI uses these phrases in content, your prospects read it and think "this is exactly me."

Template:

HOW TO SOURCE YOUR QUOTES
1. Pull from sales call recordings — transcript them and search for the moment they described the problem
2. Check testimonials and case studies you've collected
3. Review DMs and emails where clients described why they hired you
4. Look at reviews of your competitors — what are buyers complaining about?
Aim for 10–20 quotes before loading this file.

VOC QUOTES (add as many as you have):

Quote 1: "[exact words, in quotes]"
Source: [who said it — role/title only, no names]

Quote 2: "[exact words, in quotes]"
Source:

Quote 3: "[exact words, in quotes]"
Source:

[Continue for all quotes]

---

## PAGE 5: WORKING STYLE CONTEXT FILE TEMPLATE

Section header: CONTEXT FILE 04 — WORKING STYLE

What this file does: Your Working Style file tells your AI how you prefer to receive output — format, length, what to include or leave out. This is the file that stops your AI from giving you walls of text when you wanted bullet points.

Template:

DEFAULT OUTPUT FORMAT
[e.g. "Bullet points with a one-line summary at the top unless I ask for prose"]

PREFERRED LENGTH
[e.g. "Short. If something can be said in 3 sentences, don't say it in 5."]

THINGS TO ALWAYS INCLUDE
[e.g. "A clear next action at the end of any plan or strategy output"]

THINGS TO NEVER INCLUDE
[e.g. "Disclaimers, caveats, or 'it depends' statements unless I ask — just give me the answer"]

HOW I LIKE TO REVIEW DRAFTS
[e.g. "Give me the draft first, then a short list of any assumptions you made"]

---

## PAGE 6: PAINKILLER-FIRST CONTENT SKILL TEMPLATE

Section header: PAINKILLER-FIRST CONTENT SKILL

What this is: Most content leads with the solution. Painkiller-first content leads with the pain — which is what stops the scroll. Use this skill template to build your content generation skill in Cowork.

Skill Template:

INPUT
Topic: [topic]
Content type: [LinkedIn post / email / blog post / short video script]
Target audience: [who this piece is for]
Core pain to lead with: [the specific frustration or problem this piece addresses]

PROCESS
1. Open with the pain — name it in the first sentence, in the audience's words (use VOC file)
2. Agitate briefly — one sentence on why this pain persists
3. Introduce the insight or shift — what changes when you see it differently
4. Deliver the value — the practical thing they can take away
5. Close with a call to action or reflection prompt

OUTPUT
[Content type] in my brand voice (Brand Voice file), leading with pain before solution, under [word/character count for the content type], ending with [CTA or prompt].

---

## PAGE 7: LINKEDIN HOOK STRUCTURE + DISTRIBUTION MAP

Section header: THE 3-LINE LINKEDIN HOOK

Line 1: Bold claim or contrarian statement (stop the scroll)
Line 2: The tension — why this matters or why most people get it wrong
Line 3: The payoff — what they'll learn or get if they keep reading

Examples:

Example 1:
"Most AI consultants build tools. The operators building businesses build workflows.
The difference is whether you own the process or just own the output.
Here's the 3-system stack that creates recurring revenue from AI:"

Example 2:
"I replaced $4,000/month of agency spend with a single Cowork skill.
It wasn't the tool. It was having the right output spec before I built anything.
Here's how to write an output spec that actually works:"

Example 3:
"Your AI is only as good as the context it has.
Garbage in → garbage out. Every time.
The 4 files that transform your AI from generic to positioned:"

---

Section header: HUB-AND-SPOKE DISTRIBUTION MAP

[Visual diagram — design in Canva. Center hub: "LONG-FORM PIECE (blog post, video, podcast episode)". Spokes radiating out to: LinkedIn Post, Email Newsletter, Short Video Script (3 versions), Twitter/X Thread, Quote Graphic, Story/Reel Hook]

Caption: One idea. One long-form piece. Six distribution formats. Your content skill generates all of them from the same input.

---

## BACK COVER

Large display text:
BUILD WITH AI

Subtext: Join the community →
CTA: [community URL — get this from whoever owns the Build With AI Skool community before designing the back cover]

Tagline: The AI Operator Engine is waiting.
```

- [ ] **Step 2: Commit**

```bash
git add pdf-content/02-content-engine-blueprint.md
git commit -m "feat: add PDF copy source for Content Engine Blueprint"
```

---

## Task 8: PDF Content Source — Command Center Setup Guide

**Files:**
- Create: `pdf-content/04-command-center-setup-guide.md`

- [ ] **Step 1: Create the content source file**

```markdown
# Command Center Setup Guide — PDF Copy Source
> Day 4 · Operations · AI Operator Engine Playbook
> For use when building the Canva PDF

---

## COVER PAGE

Large display text:
COMMAND CENTER
SETUP GUIDE

Subtext: DAY 4 · OPERATIONS · BUILD WITH AI
Footer: buildwithai.com

---

## PAGE 2: FOUR-FILE KNOWLEDGE BASE

Section header: YOUR FOUR-FILE KNOWLEDGE BASE

What this is: Four files that every skill you build can reference. Set these up once — update them as your business evolves. Every Cowork skill you build should load these files as context.

The four files:
1. About Me — who you are, your background, your credibility
2. Brand Voice — how you write and communicate (see Day 2)
3. Working Style — how you like output delivered (see Day 2)
4. Voice of Customer — what your clients say in their own words (see Day 2)

---

CONTEXT FILE TEMPLATE: ABOUT ME

YOUR NAME
[Full name]

YOUR ROLE
[e.g. "AI Business Consultant and founder of Build With AI"]

YOUR BACKGROUND (2–3 sentences)
[What you did before, what led you here, what makes your perspective credible]

WHO YOU SERVE
[One sentence — same as your Positioning file]

YOUR CREDIBILITY MARKERS
[List 2–4: years of experience, client outcomes, credentials, notable results]

YOUR CURRENT FOCUS
[What you're working on right now — helps AI understand current context]

---

## PAGE 3: FOLDER STRUCTURE WALKTHROUGH

Section header: CONTEXT / PROJECTS / OUTPUTS FOLDER STRUCTURE

[Visual diagram — design in Canva as a folder tree]

CONTEXT/
  about-me.md
  brand-voice.md
  working-style.md
  voc-quotes.md

PROJECTS/
  [project-name]/
    brief.md          ← what this project is and what success looks like
    notes.md          ← working notes, decisions, open questions
    assets/           ← images, docs, references

OUTPUTS/
  [YYYY-MM-DD]-[output-name].[ext]   ← all finished outputs, dated

---

How to use this structure:
- CONTEXT files are permanent. Update them as your business evolves.
- PROJECTS folders are created when a project starts, archived when it's done.
- OUTPUTS are never edited after saving — create a new dated file if you need a revision.

When building a skill: always reference the 4 CONTEXT files. Reference the relevant PROJECT brief. Save all outputs to OUTPUTS with the date in the filename.

---

## PAGE 4: CAMCORDER METHOD

Section header: THE CAMCORDER METHOD

What it is: The fastest way to turn how-you-actually-do-things into a documented SOP. Record yourself doing the task, get a transcript, and use AI to convert it into a formatted procedure.

Step-by-step:

STEP 1: RECORD
Open your phone's voice memo app (or Loom, or any screen recorder). Press record. Do the task out loud — narrate what you're doing and why as you go. Don't edit. Don't stop. Raw is fine.

STEP 2: TRANSCRIPT
Upload the recording to a transcription tool (Otter.ai, Descript, or your AI of choice). Get the raw transcript. Don't clean it up.

STEP 3: SOP DRAFT PROMPT
Paste the raw transcript into Cowork or your AI tool with this exact prompt:

---
You are a business operations expert. I'm going to give you a raw, unedited transcript of me talking through how I do [TASK NAME]. Your job is to turn this into a clean, numbered SOP that another person could follow to produce the same result.

Format:
- Title: [Task Name] SOP
- Purpose: one sentence on what this procedure produces
- When to use it: one sentence on when this procedure is triggered
- Steps: numbered list, each step as an imperative sentence ("Open X", "Click Y", "Enter Z")
- Notes: any caveats or judgment calls the operator needs to know

Do not add steps that aren't in the transcript. Do not remove steps that are. If something is unclear, flag it with [UNCLEAR] rather than guessing.

TRANSCRIPT:
[paste transcript here]
---

STEP 4: REVIEW AND SAVE
Review the draft SOP. Correct any [UNCLEAR] flags. Save to your PROJECTS or CONTEXT folder as appropriate.

---

## PAGE 5: DEFINE-OUTCOME RUBRIC

Section header: DEFINE-OUTCOME RUBRIC

What it is: Before you build any skill, fill in this rubric. A skill without a clear outcome definition will drift. A skill with a clear rubric will self-correct.

Template:

| | Your Answer |
|---|---|
| **OUTCOME** | What does this skill produce? (Be specific. "A draft email" is not specific. "A 150-word follow-up email in my brand voice that answers the prospect's question and ends with a calendar link" is specific.) |
| **ONE MEASURE** | How will you know the output is good? What is the single most important quality signal? (e.g. "The prospect replies" / "No edits needed before sending" / "Passes the verification checklist") |
| **COACHING LOOP** | When the output isn't good enough, what do you adjust first? (e.g. "Tighten the output spec" / "Add more VOC examples to the context file" / "Break into two separate skills") |

Fill this in before you open Cowork. Build the skill to match what you wrote here — not the other way around.

---

## BACK COVER

Large display text:
BUILD WITH AI

Subtext: Join the community →
CTA: [community URL — get this from whoever owns the Build With AI Skool community before designing the back cover]

Tagline: The AI Operator Engine is waiting.
```

- [ ] **Step 2: Commit**

```bash
git add pdf-content/04-command-center-setup-guide.md
git commit -m "feat: add PDF copy source for Command Center Setup Guide"
```

---

## Task 9: Build the Three Notion Templates (Manual — Notion)

**Source files:** `notion-content/01-signal-stack.md`, `notion-content/03-speed-to-lead.md`, `notion-content/05-profit-first.md`

> **Prerequisite:** Complete Task 10 Steps 5 and 7 first (design and export the 3 Notion cover images in Canva) before building these templates — you need the cover PNG files ready to upload.

This task is performed manually in the Notion web app. Complete each template in order.

### For each of the three worksheets:

- [ ] **Step 1: Create a new page in the Build With AI Notion workspace**

Page title = the worksheet name (e.g. "Signal Stack Worksheet")

- [ ] **Step 2: Set the cover image**

Click "Add cover" → Upload. Upload the corresponding Canva-designed cover image (designed in Task 10 below — do Task 10 first if covers aren't ready yet).

Cover image specs:
- Dimensions: 1500 × 600px (Notion's recommended cover ratio)
- Style: dark `#0d0d0d` background, gold `#9a7c3a` text, Bebas Neue font
- Content: Day number, topic name, worksheet name, "BUILD WITH AI" wordmark

- [ ] **Step 3: Set the page icon**

Click the emoji icon area. Set to:
- Worksheet 1 (Signal Stack): 📡
- Worksheet 3 (Speed-to-Lead): ⚡
- Worksheet 5 (Profit First): 💰

- [ ] **Step 4: Build the intro callout block**

Add a Callout block (yellow/brown background). Paste the "What this worksheet does" text from the source file. Add the reader effort estimate below it.

- [ ] **Step 5: Build each content section**

Work through the source markdown file section by section. For each section:
- Add a Heading 2 block for the section title
- For tables: use a Simple Table block. Copy the header row and leave data rows blank for readers to fill in (except pre-filled reference tables like TAPS percentages, which are filled in).
- For checklists: use To-do blocks (checkboxes)
- For pre-written copy templates: use a Code block or a toggle block labelled with the touch name

- [ ] **Step 6: Add the closing callout**

At the bottom of the page: add a Callout block (yellow/brown). Text: "Ready? Go build this skill in Cowork →"

- [ ] **Step 7: Set the page to public and get the share link**

Click Share → Share to web → Turn on. Copy the public link. Save it:

| Worksheet | Notion URL |
|---|---|
| Signal Stack (Day 1) | [paste here] |
| Speed-to-Lead (Day 3) | [paste here] |
| Profit First (Day 5) | [paste here] |

- [ ] **Step 8: Test duplication**

Open the page in a private/incognito browser window. Click "Duplicate" (top-right menu). Confirm a copy is created in a test workspace. Confirm all tables, checkboxes, and callouts copy correctly.

---

## Task 10: Build the Two Canva PDFs (Manual — Canva)

**Source files:** `pdf-content/02-content-engine-blueprint.md`, `pdf-content/04-command-center-setup-guide.md`

This task is performed manually in Canva Pro.

### For each PDF:

- [ ] **Step 1: Create a new Canva design — A4 document or US Letter (8.5×11")**

Use the "Presentation" or "Document" format. Set background to `#0d0d0d` on every page.

- [ ] **Step 2: Build the cover page**

- Background: `#0d0d0d`
- Large Bebas Neue title in `#f0e6c8` (worksheet name, all-caps, centred)
- Gold line divider `#9a7c3a`
- Eyebrow text: DAY N · TOPIC · BUILD WITH AI (gold, small, letter-spaced)
- Bottom: buildwithai.com in `#aaaaaa`

- [ ] **Step 3: Build interior pages**

For each page in the content source file:
- Background: `#0d0d0d`
- Section header: Bebas Neue, `#9a7c3a`, 24–28pt
- Body text: system sans-serif, `#aaaaaa`, 10–11pt
- Template/table areas: slightly lighter background `#141414` with `#2a2a2a` borders
- Fillable fields: light grey underline `#333` (purely visual — PDF is not a form)
- All text pasted verbatim from the content source file

- [ ] **Step 4: Build the back cover**

Match the cover page style. Include: "BUILD WITH AI" wordmark, community URL, tagline "The AI Operator Engine is waiting."

- [ ] **Step 5: Also design the 3 Notion cover images in this same Canva session**

Create three additional designs at 1500 × 600px (landscape banner):
- Cover 1: "SIGNAL STACK WORKSHEET" — DAY 1 · INTELLIGENCE
- Cover 2: "SPEED-TO-LEAD WORKSHEET" — DAY 3 · SALES
- Cover 3: "PROFIT FIRST SETUP WORKSHEET" — DAY 5 · FINANCE

All three: `#0d0d0d` background, Bebas Neue title, `#9a7c3a` gold accents, "BUILD WITH AI" bottom-right.

- [ ] **Step 6: Export PDFs**

Download → PDF Print (for best quality). Save as:
- `content-engine-blueprint.pdf`
- `command-center-setup-guide.pdf`

- [ ] **Step 7: Export Notion cover images**

Download → PNG. Save as:
- `notion-cover-signal-stack.png`
- `notion-cover-speed-to-lead.png`
- `notion-cover-profit-first.png`

- [ ] **Step 8: Upload PDFs to the Build With AI domain or CDN**

Host both PDF files at stable URLs. Note the URLs:

| PDF | Hosted URL |
|---|---|
| Content Engine Blueprint | [paste here] |
| Command Center Setup Guide | [paste here] |

---

## Task 11: QA Pass + Wire Up Links

**Files:**
- Modify: `landing-pages/signal-stack/index.html` — replace `NOTION_URL_DAY1`
- Modify: `landing-pages/content-engine/index.html` — replace `PDF_URL_DAY2`
- Modify: `landing-pages/speed-to-lead/index.html` — replace `NOTION_URL_DAY3`
- Modify: `landing-pages/command-center/index.html` — replace `PDF_URL_DAY4`
- Modify: `landing-pages/profit-first/index.html` — replace `NOTION_URL_DAY5`

- [ ] **Step 1: Replace all placeholder URLs in landing pages**

In each HTML file, replace the placeholder with the real URL from Tasks 9 and 10:

`landing-pages/signal-stack/index.html`: replace `NOTION_URL_DAY1` with the Signal Stack Notion share URL
`landing-pages/content-engine/index.html`: replace `PDF_URL_DAY2` with the Content Engine Blueprint PDF URL
`landing-pages/speed-to-lead/index.html`: replace `NOTION_URL_DAY3` with the Speed-to-Lead Notion share URL
`landing-pages/command-center/index.html`: replace `PDF_URL_DAY4` with the Command Center PDF URL
`landing-pages/profit-first/index.html`: replace `NOTION_URL_DAY5` with the Profit First Notion share URL

- [ ] **Step 2: QA checklist — Landing pages**

Open each landing page in a browser and confirm:
- [ ] Day 1: CTA button opens the Signal Stack Notion template in a new tab
- [ ] Day 2: CTA button downloads the Content Engine Blueprint PDF
- [ ] Day 3: CTA button opens the Speed-to-Lead Notion template in a new tab
- [ ] Day 4: CTA button downloads the Command Center Setup Guide PDF
- [ ] Day 5: CTA button opens the Profit First Notion template in a new tab
- [ ] All 5 pages render correctly on mobile (check with browser devtools at 375px width)

- [ ] **Step 3: QA checklist — Notion templates**

For each of the 3 Notion templates, open in an incognito window and confirm:
- [ ] Page loads without requiring login
- [ ] Cover image displays correctly
- [ ] All tables have the correct number of columns and rows
- [ ] All checkboxes are unchecked (fresh for the reader)
- [ ] Pre-filled content (TAPS table, cadence copy) is present
- [ ] Duplicate button is accessible and works

- [ ] **Step 4: QA checklist — PDFs**

Download each PDF and confirm:
- [ ] Cover page matches the brand (dark, gold, Bebas Neue)
- [ ] All pages are present (check against page count in Task 10)
- [ ] All template fields and tables are readable
- [ ] File size is reasonable (under 10MB each)

- [ ] **Step 5: Commit final wired-up landing pages**

```bash
git add landing-pages/signal-stack/index.html \
        landing-pages/content-engine/index.html \
        landing-pages/speed-to-lead/index.html \
        landing-pages/command-center/index.html \
        landing-pages/profit-first/index.html
git commit -m "feat: wire up all landing page CTA links to live Notion and PDF URLs"
```

- [ ] **Step 6: Deploy landing pages to the Build With AI domain**

Upload the `landing-pages/` directory to your host. Verify the following URLs are live:
- `yourdomain.com/signal-stack`
- `yourdomain.com/content-engine`
- `yourdomain.com/speed-to-lead`
- `yourdomain.com/command-center`
- `yourdomain.com/profit-first`

- [ ] **Step 7: Update the email sequence CTAs**

In your email platform, replace the placeholder CTA links in each of the 5 emails with the corresponding live domain URLs from Step 6.

---

## Summary

| Task | Type | Output |
|---|---|---|
| 1 | Code | `landing-pages/styles.css` |
| 2 | Code | Day 1 landing page |
| 3 | Code | Days 2–5 landing pages |
| 4 | Content | Notion source for Worksheet 1 |
| 5 | Content | Notion source for Worksheet 3 |
| 6 | Content | Notion source for Worksheet 5 |
| 7 | Content | PDF source for Blueprint |
| 8 | Content | PDF source for Setup Guide |
| 9 | Manual (Notion) | 3 live public Notion templates |
| 10 | Manual (Canva) | 2 PDFs + 3 Notion cover images |
| 11 | Code + Manual | All links wired, QA passed, deployed |
