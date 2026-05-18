# AI Operator Engine Playbook — Design Spec

**Date:** 2026-05-17
**Brand:** Build With AI
**Purpose:** Five lead-magnet assets delivered via a 5-day email sequence to non-members. Each email CTA → branded landing page → worksheet (Notion template or PDF download).

---

## Overview

15 total assets: 5 landing pages + 3 Notion templates + 2 PDFs.

| Day | Email Topic | Asset Name | Format | Landing CTA |
|---|---|---|---|---|
| 1 | Intelligence | Signal Stack Worksheet | Notion template | OPEN WORKSHEET → |
| 2 | Marketing | Content Engine Blueprint | PDF (Canva) | DOWNLOAD NOW → |
| 3 | Sales | Speed-to-Lead Worksheet | Notion template | OPEN WORKSHEET → |
| 4 | Operations | Command Center Setup Guide | PDF (Canva) | DOWNLOAD NOW → |
| 5 | Finance | Profit First Setup Worksheet | Notion template | OPEN WORKSHEET → |

---

## Audience

Non-members of the Build With AI community. AI-savvy entrepreneurs and operators who are interested in starting or scaling businesses using AI. They will not print anything — all assets must work entirely on screen.

---

## Visual Brand

Derived from existing Build With AI brand imagery. No formal brand kit exists.

| Token | Value |
|---|---|
| Background | `#0d0d0d` |
| Gold accent | `#9a7c3a` |
| Headline | `#f0e6c8` |
| Body text | `#aaaaaa` |
| Subtle borders | `#2a2a2a` |
| Display font | Bebas Neue (Google Fonts, free) |
| Body font | System sans-serif |

Aesthetic: dark/masculine/premium. Near-black backgrounds, gold/amber type and accents, bold all-caps display headings, cinematic feel. Matches the "Marketing System / Sales System / Operations System" imagery used across the brand.

---

## 1. Landing Pages (5)

### Structure

One HTML/CSS template with swapped content per page. Full viewport height, vertically centered, no scroll. Hosted on the existing Build With AI domain.

```
[eyebrow]    DAY {N} · {TOPIC} · BUILD WITH AI       ← gold, 9px, letter-spaced
[title]      {WORKSHEET NAME}                          ← #f0e6c8, Bebas Neue, 48–60px, all-caps
[divider]    40px gold line                            ← #9a7c3a
[button]     {CTA TEXT}                                ← gold bg, black text, 10px bold all-caps
[footer]     BUILD WITH AI                             ← #333, 9px, letter-spaced, bottom of viewport
```

### Per-page content

| Page | Eyebrow | Title | CTA |
|---|---|---|---|
| 1 | DAY 1 · INTELLIGENCE · BUILD WITH AI | SIGNAL STACK WORKSHEET | OPEN WORKSHEET → |
| 2 | DAY 2 · MARKETING · BUILD WITH AI | CONTENT ENGINE BLUEPRINT | DOWNLOAD NOW → |
| 3 | DAY 3 · SALES · BUILD WITH AI | SPEED-TO-LEAD WORKSHEET | OPEN WORKSHEET → |
| 4 | DAY 4 · OPERATIONS · BUILD WITH AI | COMMAND CENTER SETUP GUIDE | DOWNLOAD NOW → |
| 5 | DAY 5 · FINANCE · BUILD WITH AI | PROFIT FIRST SETUP WORKSHEET | OPEN WORKSHEET → |

### Technical

- Pure HTML/CSS, no JS required
- Button links: Notion pages (days 1, 3, 5) or direct PDF file download (days 2, 4)
- URL slugs: `/signal-stack`, `/content-engine`, `/speed-to-lead`, `/command-center`, `/profit-first`
- Each page is standalone — no shared navigation

---

## 2. Notion Templates (3 — Days 1, 3, 5)

### Workspace setup

Hosted in the Build With AI Notion workspace. Each template is a public page. Reader clicks "Duplicate" to get their own fillable copy. No Notion account required to view; free Notion account required to duplicate.

### Template structure (all three)

```
[Cover image]     Dark/gold Canva banner, unique per worksheet
[Page icon]       Custom emoji matching the day's theme
[Page title]      Worksheet name
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
[Intro callout]   What this worksheet does + reader time estimate
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
[Section 1..N]    Content sections (see per-worksheet specs below)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
[Closing callout] "Ready? Build this skill in Cowork →"
```

Callout blocks use Notion's yellow/brown background (closest to gold available natively). Section headers use Heading 2. Fillable fields use toggle blocks or inline text prompts. Checklists use native Notion checkboxes. Tables use Notion database or simple table blocks.

### Worksheet 1 — Signal Stack Worksheet

**Icon:** 📡 **Reader effort:** ~1 afternoon

Sections:
1. **Your Signal Sources** — text list (3–5 rows): Source name, URL, why it matters
2. **Trigger Events to Watch** — table: Event type, what it signals, how to respond
3. **Weekly Brief Output Template** — pre-filled template with placeholders: per-source summary, cross-source takeaways, action items, source link beside every claim
4. **Build This Skill in Cowork** — numbered steps (reader follows along)
5. **First-Month Verification Checklist** — checkboxes: 3 random claims per brief, confirm against source

### Worksheet 3 — Speed-to-Lead Worksheet

**Icon:** ⚡ **Reader effort:** ~2 hours

Sections:
1. **Choose Your Channel** — checklist: contact form, email, LinkedIn DMs, voicemail; space to note which they selected and why
2. **Skill Structure** — three-row table: Input / Process / Output; reader fills in each cell
3. **5-Touch Cadence Templates** — five pre-written copy blocks (Min 0, Day 1, Day 3, Day 7, Day 14) with placeholder brackets for reader to personalise
4. **Reply Verification Checklist** — checkboxes: answers the question, cites correctly, stays in scope

### Worksheet 5 — Profit First Setup Worksheet

**Icon:** 💰 **Reader effort:** ~30 min setup, 20 min/month ongoing

Sections:
1. **Foundational Five Account Setup** — checklist: Income, Profit, Owner's Comp, Tax, OpEx; space to note bank and account nickname for each
2. **TAPS Percentages by Revenue Tier** — reference table (pre-filled): Under $250K / $250K–$500K / $500K–$1M / $1M+; reader checks off their tier row
3. **10/25 Allocation Cadence** — instructions + calendar template (two dates per month to note)
4. **Finance Summary Skill Template** — three-row table: Input / Process / Output
5. **Quarterly Profit Distribution Ritual** — checklist of steps for each quarterly distribution

---

## 3. PDFs (2 — Days 2 and 4)

### Design

Built in Canva using the Build With AI visual brand. Dark `#0d0d0d` background throughout. Multi-page documents. Hosted on the Build With AI domain or a CDN; downloaded directly from the landing page button.

Each PDF has:
- Cover page: dark/gold, Bebas Neue title, day number, Build With AI wordmark
- Interior pages: dark background, gold section headers, body text `#aaaaaa`, subtle `#2a2a2a` page borders or dividers
- Back page: Build With AI branding + prompt to join the community

### PDF 2 — Content Engine Blueprint

**Reader effort:** ~90 minutes | **Pages:** ~8–10

Page breakdown:
1. Cover
2. **Context File Templates** (4 pages, one per file): Positioning, Brand Voice, Voice of Customer, Working Style — each page has the file name as a large header, a brief description of the file's purpose, and a pre-formatted template with labelled fields
3. **VOC Quote Sourcing** — instructions for finding 10–20 verbatim quotes; example sources
4. **Painkiller-First Content Skill Template** — Input / Process / Output structure, pre-formatted
5. **LinkedIn Hook Structure** — the 3-line framework with 3 worked examples
6. **Hub-and-Spoke Distribution Map** — visual diagram showing how one piece of content distributes across channels
7. Back cover

### PDF 4 — Command Center Setup Guide

**Reader effort:** ~45 minutes setup, ongoing for SOP capture | **Pages:** ~8–10

Page breakdown:
1. Cover
2. **Four-File Knowledge Base** — templates for About Me, Brand Voice, Working Style, VOC; same format as PDF 2's context file pages
3. **Folder Structure Walkthrough** — visual diagram of CONTEXT / PROJECTS / OUTPUTS structure with explanations per folder
4. **Camcorder Method** — step-by-step: record → transcript → SOP draft prompt; includes the exact prompt to use
5. **Define-Outcome Rubric** — template table: Outcome / One Measure / Coaching Loop
6. Back cover

---

## Build Order

1. **Landing page HTML template** — build once, clone and swap content 5×
2. **Canva PDF template** — build master dark/gold layout once, populate content for PDFs 2 and 4
3. **Notion cover images** — design in Canva, export 3 cover banners (one per worksheet)
4. **Notion templates** — build worksheets 1, 3, 5 using the shared structure
5. **QA pass** — verify all links, duplicate Notion templates to confirm they work, download PDFs to confirm formatting
6. **Wire up landing pages** — update button links to final Notion URLs and PDF file paths
