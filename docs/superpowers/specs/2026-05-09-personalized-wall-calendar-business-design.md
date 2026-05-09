# Personalized Wall Calendar Business — System Design

**Date:** 2026-05-09
**Status:** Approved (v2 — updated after review)

---

## Overview

A semi-automated business that sells personalized large-format wall calendars to families (primarily moms) in the US and Canada. Customers call in, a voice AI collects their events for the year, Claude auto-populates a Canva template with event-matched icons, the owner reviews the output, the customer approves via a custom desktop-optimized page with interactive frame preview and click-to-correct, and Gelato prints and ships the calendar on demand. The owner's only recurring touchpoint is a ~5-minute quality review per order.

---

## Products

| SKU | Description | Intro Price (USD) | Intro Price (CAD) | Target Price (post-testimonials) |
|---|---|---|---|---|
| Full Year | 12 consecutive months, 24×36" poster | $59 | $79 | $120–150 USD |
| Half Year | 6 consecutive months, 24×36" poster | $39 | $49 | $70–90 USD |

- **Rolling start date:** Calendar always begins the month after the customer's order date. No fixed January start.
- **Visual styles:** Two primary Canva template files (one per SKU: Full Year and Half Year). A third visual variant may be added later but is not in scope for launch — all automation uses the same pipeline regardless of visual style.
- **Branding:** Each calendar has a designated branding area (not the customer name) — this is advertising space for the business.
- **Future SKU:** School Year calendar (September start, 10 months through June) — natural fit for the mom audience, not in initial launch.

---

## Tech Stack

| Layer | Tool | Cost |
|---|---|---|
| CRM / voice agent / landing page / email / approval page | Go High Level (GHL) | Existing subscription |
| Automation orchestration | Make.com | ~$10–20/mo |
| AI event extraction + Canva population | Claude API (Anthropic) | Pay per use (~$0.10–0.30/order est.) — Claude Pro already owned |
| Calendar template design + PDF export | Canva Pro | Already owned — no new cost |
| Print + fulfillment | Gelato | ~$12–15 USD per print + shipping |
| Frame affiliate revenue | Amazon Associates | Free (commission income) |
| Custom approval page hosting | GHL custom page or lightweight external host | Included in GHL or minimal cost |

**Net new monthly tool cost: ~$10–20/mo (Make.com only)**

---

## Social Media Strategy

### Accounts
Create dedicated **TikTok** and **Instagram** accounts specifically for this business. Post the same content to both simultaneously.

- **TikTok:** Primary reach driver. The algorithm surfaces physical products to moms organically. Post: time-lapses of the calendar being filled in, reaction videos, "what goes on my family calendar" content, influencer reposts.
- **Instagram:** Primary affiliate storefront. Bio link → Linktree or GHL landing page. Story highlights for: "Our Calendars," "Frame Options," "Markers & Accessories." Tag affiliate products directly in posts.

### Paid Ads (future — after testimonials)
- Run search ads targeting **"big ass calendar"** and related large-format family calendar searches.
- Do not run paid ads until at least 15–20 orders are complete and testimonials are in hand.

### Influencer Launch Strategy
Gift 3–5 mom influencers a free calendar before launch. Cost: ~$15 print + ~$10 shipping per influencer ≈ $125 total.
- Brief them to post an unboxing + calendar reveal + how it works on their wall.
- Provide them with your DM keyword and landing page link.
- Followers who DM the keyword → GHL automation replies with booking link.

---

## Customer Journey — 6 Steps

### Step 1 — Discovery

- **Influencer DM trigger:** Follower DMs keyword → GHL replies with landing page link + booking CTA.
- **Organic social:** Instagram/TikTok content → link in bio → GHL landing page.
- **Landing page (GHL):** Explains product, shows calendar examples, states intro pricing, single CTA: "Book Your Call." No payment at this stage.

---

### Step 2 — Voice Agent Call (GHL)

#### Pre-Call Preparation (Reduces Drop-Off)
Before the call, GHL sends the customer a brief SMS + email:

> *"Getting excited for your call! Here's what we'll go through together so you can think ahead — no need to write anything down: birthdays & anniversaries, trips and vacations, school events, recurring appointments, and any other important dates. See you soon!"*

No prep required — the message primes them mentally without creating a homework barrier.

#### Call Design Principles
- **Lowest friction first:** The agent opens warmly, not like a form. Tone: "Let's build your calendar together."
- **No drop-off triggers:** Do not ask them to call back later to gather info — the agent walks them through it live, category by category.
- **Name spelling:** If a name sounds unusual or the agent is uncertain, it asks: *"Can you spell that for me so we make sure it's perfect on the calendar?"*
- **"Anything else?" passes:** At the end of every category, the agent asks: *"Is there anything else for [category] you'd like on the calendar?"* before moving to the next.

#### Information Collected (in order)

1. **Full name** — agent asks for spelling if name sounds unusual
2. **Shipping address** (street, city, province/state, postal/zip, country) — country auto-determines holiday set; no explicit question about holidays needed
3. **Template choice:** Full Year (12 months) or Half Year (6 months)
4. **Calendar start month** — agent suggests "next month" as the default
5. **Birthdays & anniversaries** — name (with spelling if needed) + month/day for each; "anything else for birthdays?"
6. **Trips & vacations** — destination + start and end dates; "anything else for trips?"
7. **School events** — first/last day of school, breaks, sports seasons, performances, holidays; "anything else for school?"
8. **Recurring appointments** — weekly activities, monthly events; "anything else recurring?"
9. **Other important dates** — open category; "is there anything else at all you'd like on your calendar?"
10. **Frame + plexiglass upsell (Upsell #1)** — offered conversationally at the end: *"Would you like to add a frame? We recommend a poster frame with a plexiglass front so you can use dry-erase markers to make quick changes — it makes the whole thing interactive for your family."*
11. **Payment link** — sent via SMS immediately after the call ends

---

### Step 3 — AI Pipeline (Make.com + Claude API + Canva API)

**Trigger:** GHL call ends and transcript is available.

1. **Make.com** receives the call transcript via GHL webhook.
2. **Claude API** reads the transcript and outputs a structured JSON object:
   - Customer name (with correct spelling)
   - Shipping address + country
   - Template SKU (Full Year / Half Year)
   - Start month + year
   - Holiday set (US or Canadian, auto-selected from country)
   - All events with: date, label, event type (birthday, anniversary, trip, school, recurring, other)
3. **Make.com** uses Claude's structured JSON to call the **Canva API** and populate the correct template:
   - Month headers populated dynamically (rolling start)
   - All date cells populated with event label + **matching icon**
   - Public holidays pre-filled for the correct country + holiday icon
   - Branding area populated in the designated spot (not the title)
4. **Event icons** — Claude assigns an appropriate icon per event type:
   - Birthday → 🎂 cake, 🧁 cupcake, or 🎉 party hat (varied per event for visual interest)
   - Anniversary → 💕 hearts
   - Trip/vacation → ✈️ plane or 🏖️ beach
   - School start/end → 🎒 backpack or 📚 books
   - Sports/activity → 🏅 medal or relevant sport icon
   - Holiday → appropriate seasonal icon (🎄 🦃 🎆 etc.)
   - Recurring appointment → 📅 calendar
   - Other → ⭐ star
5. **Canva** exports a print-ready high-resolution PNG/PDF at 24×36".
6. PDF + event JSON are stored; owner review notification sent.

---

### Step 4 — Owner Review (~5 minutes)

Owner receives an email with a link to preview the PDF.

Owner checks:
- All events are on the correct dates
- Name spellings are correct
- No events were missed from the transcript
- Icons are appropriate and look clean
- Design is print-ready

If corrections needed: owner edits directly in Canva and re-exports. Make.com re-ingests the updated file.

When satisfied: owner clicks **Approve** in GHL/Make.com interface → triggers customer approval email.

---

### Step 5 — Customer Approval (Custom Page — Desktop Only)

#### Delivery
- **Email only** — no SMS approval link (SMS is used only as a nudge to check email).
- **SMS nudge:** "Your calendar proof is ready! Check your email to review and approve it on your computer."
- **Email subject:** "Click here to approve your personalised calendar design"
- **Email body:** Brief intro + zoom instructions (see below) + single large CTA button.

#### Zoom Instructions (in the email and at the top of the approval page)
> *"To zoom in: on a Mac, hold Ctrl and scroll up with your mouse wheel, or pinch out on your trackpad. On a PC, hold Ctrl and press + on your keyboard. On the approval page, you can also click any month to zoom into it directly."*

#### Approval Time Limit
- Customer has **72 hours** to approve from the time the email is sent.
- At **48 hours**: GHL sends an automatic reminder email with the same subject line + "Reminder" prefix.
- At **72 hours** with no response: GHL sends a **"last chance" email** — *"Your calendar will be sent to print in 24 hours. Click here to make any final changes before it's printed."*
- At **96 hours** (24 hours after final notice): calendar auto-approves and Gelato order is placed automatically.

#### Custom Approval Page Features

The approval page is a **custom-built HTML page** (hosted via GHL or lightweight external host). It is not a native GHL survey page. Required features:

**1. Calendar Preview with Frame Selector**
The calendar is displayed as a high-resolution zoomable image. Above/beside the calendar, a frame style selector:

| Option | Preview |
|---|---|
| No frame | Calendar image only |
| Black frame | Black frame overlay on calendar image |
| Silver frame | Silver/aluminum frame overlay |
| Wood frame | Natural wood tone frame overlay |
| Gold frame | Gold frame overlay |

Clicking a frame option swaps the frame overlay image in real time (CSS/JS). Below the frame previews: Amazon affiliate links for each selected frame style, plus a dry-erase marker affiliate link. Customer clicks to purchase the frame separately — no inventory or handling by the owner.

**2. Click-to-Correct**
The calendar image is overlaid with an invisible grid matching the date cells. Clicking any date cell opens a popup:

> **"Request a correction for [Month] [Day]"**
> Current text: *[what's currently in the cell]*
> What should it say? [text field]
> [Submit Correction] [Cancel]

Submitted corrections are collected and sent to the owner as a structured list (date + current text + requested change). The owner makes edits in Canva and re-sends the approval page. The loop repeats until no corrections are submitted.

**3. Approval Button**
- Large, prominent: **"Looks perfect — send to print!"**
- On click: confirmation modal — *"Great! Your calendar is on its way to the printer. You'll receive a tracking number within 1–2 business days."*
- Approval triggers Make.com → Gelato order.

---

### Step 6 — Print & Ship (Gelato)

1. Customer approval (or auto-approval after 96 hours) triggers Make.com.
2. Make.com sends print-ready PDF + shipping address to Gelato API.
3. Gelato routes to nearest US or Canadian print partner → prints 24×36" poster.
4. Gelato ships directly to customer (3–6 business days).
5. Tracking number sent to customer automatically by Gelato.
6. GHL sends confirmation email including:
   - Tracking link
   - Amazon affiliate frame links (matching what they previewed on the approval page)
   - Dry-erase marker affiliate link
   - Care note: *"Frame your calendar behind plexiglass to protect the print. Use dry-erase markers on the plexiglass to make quick updates without touching the calendar."*

---

## Frame & Plexiglass Strategy

The owner does not purchase, hold, stock, or ship frames. All frame sales are Amazon affiliate links.

**Curated 24×36" frame options with acrylic/plexiglass front:**
- **Black:** Americanflat 24×36 with polished plexiglass
- **Silver/aluminum:** Homso 24×36 metal frame with acrylic
- **Wood:** [natural wood 24×36 poster frame — to be sourced at setup]
- **Gold:** [gold 24×36 poster frame — to be sourced at setup]
- **Budget multi-pack:** PETAFLOP 4-pack 24×36 with plexiglass

Affiliate links surfaced at: approval page frame selector (Step 5), confirmation email (Step 6), and Instagram bio/highlights (ongoing).

---

## Pricing & Unit Economics

| Item | Cost (USD) |
|---|---|
| Gelato print (24×36") | ~$12–15 |
| Gelato shipping (US) | ~$5–8 |
| Gelato shipping (Canada) | ~$8–12 |
| Claude API per order | ~$0.10–0.30 |
| Make.com (amortized) | ~$0.50–1.00 |
| **Total COGS per full year order (US)** | **~$18–24** |

*Canva Pro and Claude Pro are existing subscriptions — not included in per-order COGS.*

**Intro pricing margin:** $59 − $21 avg COGS = ~$38 gross margin per US order
**Target pricing margin:** $135 − $21 avg COGS = ~$114 gross margin per US order

---

## Launch Sequence

1. Create TikTok and Instagram accounts for the business
2. Set up GHL landing page, DM keyword automation, and pre-call SMS/email
3. Set up GHL voice agent with structured call script and category flow
4. Build Canva templates (Full Year + Half Year) with placeholder fields and icon library
5. Build Make.com automation: GHL webhook → Claude API → Canva API → PDF → owner notification
6. Build custom approval page: zoomable calendar, frame selector with overlays, click-to-correct, approval button, time-limit triggers
7. Set up Gelato account and API connection in Make.com
8. Register Amazon Associates and build affiliate link set for frames + markers
9. Test end-to-end with a personal order
10. Gift 3–5 influencers — ship calendars, brief on posting
11. Go live: publish social accounts, turn on landing page

---

## Open Questions / Future Considerations

- **GHL voice agent quality:** Test call quality early — GHL's voice AI may need prompt tuning for handling many events in sequence. Fallback: post-call SMS form for customers to add events they forgot.
- **Canva API for icon placement:** Confirm Canva API supports placing small icons in individual date cells at the required resolution. Fallback: Claude generates an HTML/CSS calendar template rendered to PDF via headless browser (Puppeteer).
- **Click-to-correct grid accuracy:** The invisible click grid must align precisely with the calendar image at all zoom levels. Requires careful implementation and cross-browser testing.
- **Gelato Canada print quality:** Verify 24×36" output quality at Canadian print partners before launch.
- **Wood and gold frame sourcing:** Find specific Amazon products for these two frame options before the approval page is built.
- **School Year SKU:** Add after first 20 orders.
- **Bundling:** "Two Half Years = one Full Year" pricing or a bundle discount could increase average order value.
- **Auto-approval ethics:** Inform customers in the approval email that the calendar will auto-approve after 96 hours if no response, so there are no surprises.
