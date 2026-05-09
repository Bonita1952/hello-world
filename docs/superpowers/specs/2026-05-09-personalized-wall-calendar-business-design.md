# Personalized Wall Calendar Business — System Design

**Date:** 2026-05-09
**Status:** Approved

---

## Overview

A semi-automated business that sells personalized large-format wall calendars to families (primarily moms) in the US and Canada. Customers call in, a voice AI collects their events for the year, Claude auto-populates a Canva template, the owner reviews the output, the customer approves via a desktop-optimized page, and Gelato prints and ships the calendar on demand. The owner's only recurring touchpoint is a ~5-minute quality review per order.

---

## Products

| SKU | Description | Intro Price (USD) | Intro Price (CAD) | Target Price (post-testimonials) |
|---|---|---|---|---|
| Full Year | 12 consecutive months, 24×36" poster | $59 | $79 | $120–150 USD |
| Half Year | 6 consecutive months, 24×36" poster | $39 | $49 | $70–90 USD |

- **Rolling start date:** Calendar always begins the month after the customer's order date. No fixed January start.
- **Visual styles:** Both SKUs share the same design aesthetic. Two primary Canva template files (one per SKU: Full Year and Half Year). A third visual variant may be added later but is not in scope for launch — all automation uses the same pipeline regardless of visual style.
- **Future SKU:** School Year calendar (September start, 10 months through June) — natural fit for the mom audience, not in initial launch.

---

## Tech Stack

| Layer | Tool | Cost |
|---|---|---|
| CRM / voice agent / landing page / email / approval page | Go High Level (GHL) | Existing subscription |
| Automation orchestration | Make.com | ~$10–20/mo |
| AI event extraction + Canva population | Claude API (Anthropic) | Pay per use (~$0.10–0.30/order est.) |
| Calendar template design + PDF export | Canva Pro | ~$15/mo |
| Print + fulfillment | Gelato | ~$12–15 USD per print + shipping |
| Frame affiliate revenue | Amazon Associates | Free (commission income) |

**Total new monthly tool cost:** ~$25–35/mo

---

## Customer Journey — 6 Steps

### Step 1 — Discovery

**Launch phase (influencer strategy):**
- Gift 3–5 mom influencers a free calendar. Cost: ~$15 print + ~$10 shipping per influencer = ~$125 total.
- Influencer posts on Instagram/TikTok → followers DM a keyword → GHL automation replies with a landing page link.
- No ad spend required to get first paying customers.

**Ongoing:**
- Organic Instagram/TikTok content → link in bio → GHL landing page.
- GHL landing page explains product, shows templates, states intro pricing, and has a single CTA: "Book Your Call."

---

### Step 2 — Voice Agent Call (GHL)

Customer books a call slot via GHL. The GHL AI voice agent calls them and collects all of the following:

1. Full name
2. Shipping address (street, city, province/state, postal/zip code, country)
   - Country is inferred from address — used to auto-select holiday set (no explicit question needed)
3. Template choice: Full Year or Half Year
4. Calendar start month (agent suggests "next month" as default)
5. Birthdays and anniversaries (name + month/day for each)
6. Trips and vacations (destination + start and end dates)
7. School events (first/last day, breaks, sports seasons, performances, etc.)
8. Recurring appointments and other events
9. Frame + plexiglass upsell offer **(Upsell #1)** — yes/no on the call; if yes, Amazon affiliate link included in confirmation
10. Payment collected via SMS link sent immediately after the call ends

The voice agent call script must be designed to prompt and confirm each category clearly, and handle open-ended "anything else?" passes at the end of each section.

---

### Step 3 — AI Pipeline (Make.com + Claude API + Canva API)

Trigger: GHL call ends and transcript is available.

1. **Make.com** receives the call transcript via GHL webhook.
2. **Claude API** reads the transcript and outputs a structured JSON object containing:
   - Customer name
   - Shipping address + country
   - Template SKU (Full Year / Half Year)
   - Start month + year
   - Holiday set (US or Canadian, based on country)
   - All events with dates, labels, and types (birthday, trip, school, recurring, etc.)
3. **Make.com** uses Claude's structured JSON output to call the **Canva API** and populate the correct template:
   - Month headers populated dynamically (rolling start)
   - All date cells populated with event labels
   - Public holidays pre-filled for the correct country
   - Customer name placed in the header/title area
4. **Canva** exports a print-ready PDF at 24×36" resolution.
5. PDF is stored and a review notification is sent to the owner.

---

### Step 4 — Owner Review (~5 minutes)

Owner receives an email/notification with a link to preview the PDF.

Owner checks:
- All events are on the correct dates
- Spelling is correct
- No events were missed from the transcript
- Design looks clean and print-ready

If corrections are needed: owner edits directly in Canva and re-exports. Make.com re-ingests the updated PDF.

When satisfied: owner clicks **Approve** in a simple GHL or Make.com interface. This triggers the customer approval email.

---

### Step 5 — Customer Approval (GHL — Desktop Only)

**Delivery method:** Email only — no SMS link. SMS is used only to notify the customer that their proof is ready and to check their email.

**Email subject:** "Your calendar proof is ready — please open on a computer to review"

**Email body:** Brief explanation that the link is best viewed on a desktop so they can see all the date detail clearly. Single CTA button linking to their GHL approval page.

**GHL Approval Page:**
- Desktop-optimized layout
- Full 24×36" PDF embedded and zoomable
- Note: "We recommend zooming in to verify each month's events"
- Frame + plexiglass upsell with Amazon affiliate links **(Upsell #2)**
  - 2–3 curated frame options (black, silver, gold) with affiliate links
  - Dry-erase marker recommendation (affiliate link)
  - Brief explanation: "Place the frame over your calendar — write on the plexiglass with dry-erase markers for last-minute changes"
- Two actions: **"Looks great — send to print!"** or **"I need a correction"** (text field)

**If correction requested:** Owner is notified, edits in Canva, and re-sends for approval. Loop repeats until approved.

**If approved:** Make.com triggers Gelato order automatically.

---

### Step 6 — Print & Ship (Gelato)

1. Make.com sends the print-ready PDF + shipping address to the Gelato API.
2. Gelato routes to the nearest print partner (US or Canada) and prints the 24×36" poster.
3. Gelato ships directly to the customer (3–6 business days).
4. Tracking number sent to customer automatically by Gelato.
5. Confirmation email (GHL) includes:
   - Tracking link
   - Amazon affiliate links for frames (same options as approval page)
   - Dry-erase marker recommendation
   - Care instructions: "Your calendar is printed on archival paper — frame it behind plexiglass to protect it"

---

## Frame & Plexiglass Strategy

The owner does not purchase, hold, stock, or ship frames. All frame sales are handled via Amazon Associates affiliate links.

**Curated frame recommendations (24×36", acrylic/plexiglass front):**
- Black: Americanflat 24×36 with polished plexiglass
- Budget multi-pack: PETAFLOP 4-pack 24×36 with plexiglass
- Metal/modern: Homso 24×36 metal frame with acrylic

Affiliate links are surfaced at two touchpoints: the customer approval page (Step 5) and the post-print confirmation email (Step 6).

---

## Pricing & Unit Economics

| Item | Cost (USD) |
|---|---|
| Gelato print (24×36") | ~$12–15 |
| Gelato shipping (US) | ~$5–8 |
| Gelato shipping (Canada) | ~$8–12 |
| Claude API per order | ~$0.10–0.30 |
| Make.com (amortized) | ~$0.50–1.00 |
| Canva Pro (amortized at 50 orders/mo) | ~$0.30 |
| **Total COGS per full year order (US)** | **~$18–25** |

**Intro pricing margin:** $59 - $22 avg COGS = ~$37 gross margin per order
**Target pricing margin:** $135 - $22 avg COGS = ~$113 gross margin per order

---

## Launch Plan

1. Set up GHL landing page and voice agent call script
2. Set up Canva Pro templates (Full Year + Half Year) with placeholder fields for Canva API
3. Build Make.com automation: GHL webhook → Claude API → Canva API → PDF → owner notification
4. Set up GHL owner approval trigger and customer approval page
5. Connect Gelato API to Make.com for auto-fulfillment
6. Test full flow end-to-end with a real order (use your own calendar or a friend's)
7. Gift 3–5 influencers — ship their calendars and brief them on posting
8. Go live: post on social, turn on landing page

---

## Open Questions / Future Considerations

- **GHL voice agent limitations:** GHL's built-in voice AI may struggle with complex date entry (e.g., "my daughter's birthday is March 3rd" repeated across many events). May need to test call quality and consider a fallback to a post-call SMS form for complex event lists.
- **Canva API capability:** The Canva API's editing capabilities for complex layouts should be prototyped early. If it can't reliably place text in individual date cells, the fallback is Claude generating an HTML template rendered to PDF via a headless browser.
- **Canadian print quality via Gelato:** Confirm Gelato's Canadian print partner network can produce 24×36" at adequate quality before launch.
- **School Year SKU:** Natural next product. Add after first 20 orders.
- **Bundling:** Full Year + Half Year bundle, or "two halves = one full year" pricing could increase average order value.
