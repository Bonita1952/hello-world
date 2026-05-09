# Personalized Wall Calendar Business — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a semi-automated system that converts a customer voice call into a personalized 24×36" wall calendar, gets customer approval via a custom web page, and triggers print-on-demand fulfillment — with the owner spending ~5 minutes per order.

**Architecture:** GHL handles the customer-facing touchpoints (landing page, voice agent, emails, DM automation). Make.com orchestrates the pipeline. Claude API extracts events from call transcripts and assigns icons. Canva Pro API populates templates and exports print-ready PDFs. Gelato prints and ships. A custom HTML approval page (the only developer component) handles zoomable PDF preview, interactive frame selection, click-to-correct, and the approve trigger.

**Tech Stack:** Go High Level, Make.com, Claude API (Anthropic), Canva Pro API, Gelato API, Amazon Associates, HTML/CSS/JavaScript (approval page only)

---

## Task Labels
- 🟢 **No-code** — Owner does this directly in a UI tool
- 🟡 **Low-code** — Requires configuring Make.com scenarios or API credentials
- 🔴 **Developer** — Requires writing code; hire a developer or use Claude Code

---

## Phase 1: Accounts & Foundation

### Task 1: Create Social Media Accounts 🟢

**What this does:** Establishes your brand presence before influencer outreach.

- [ ] Create a **TikTok** business account with your calendar brand name
- [ ] Create an **Instagram** business account with the same brand name and handle
- [ ] Write a bio for both: 1 sentence on what you sell + "Link below to order"
- [ ] On Instagram: set up a **Linktree** (free at linktree.com) or use GHL's link-in-bio feature — add links for: "Order Your Calendar," "Frame Options," "Dry-Erase Markers"
- [ ] On Instagram: create Highlights covers for: "Our Calendars," "Frames & Accessories," "How It Works"
- [ ] Do NOT post yet — wait until influencer calendars are ready
- [ ] Commit: note your TikTok handle, Instagram handle, and Linktree URL in a notes doc

---

### Task 2: Set Up Gelato Account + Verify Print Quality 🟢

**What this does:** Confirms Gelato can produce your product before you sell it.

- [ ] Create a free account at gelato.com
- [ ] Navigate to Products → Posters → confirm 24×36" (61×91cm) is available
- [ ] In Gelato's product catalog, confirm shipping is available to both **United States** and **Canada**
- [ ] Create a test order: upload a placeholder PDF (a blank white 24×36" document) and order **one copy shipped to yourself**
- [ ] When it arrives (~1 week): verify paper weight, print clarity, and that the size is correct for standard poster frames
- [ ] If quality is acceptable: note Gelato as confirmed supplier. If not: evaluate Printful as backup.
- [ ] In Gelato's dashboard: go to Settings → API → generate an **API key** and save it securely (you'll need it in Phase 3)

---

### Task 3: Register Amazon Associates + Build Affiliate Link Set 🟢

**What this does:** Creates the affiliate links used on the approval page and in emails.

- [ ] Go to affiliate-program.amazon.com and apply for an Amazon Associates account
- [ ] Also apply at **Amazon.ca Associates** (separate program for Canadian customers)
- [ ] Once approved, search Amazon for each product and generate affiliate links:

| Product | Search term | Notes |
|---|---|---|
| Black frame | "Americanflat 24x36 poster frame plexiglass black" | Primary recommendation |
| Silver/aluminum frame | "Homso 24x36 metal poster frame acrylic" | Modern option |
| Wood frame | "24x36 poster frame wood plexiglass" | Find one with acrylic/plexiglass front |
| Gold frame | "24x36 poster frame gold plexiglass" | Find one with acrylic/plexiglass front |
| Dry-erase markers | "Expo dry erase markers fine tip" | Any reputable brand |

- [ ] Save all 5 affiliate links in a document. You'll paste them into the approval page and email templates.
- [ ] Note: Amazon Associates requires making qualifying sales within 180 days of approval — your calendar sales will satisfy this.

---

### Task 4: Build Canva Calendar Templates 🟢

**What this does:** Creates the two master templates the AI will populate for every order.

**Important:** These templates must use Canva's text element naming conventions so the API can target each cell by name. Work with your designer or follow these exact requirements.

#### Full Year Template (12 months)
- [ ] Create a new Canva design: **Custom Size → 24 inches × 36 inches** (at 150dpi minimum, ideally 300dpi)
- [ ] Layout: 3 columns × 4 rows of month blocks, or 2 columns × 6 rows — pick whichever fits best visually
- [ ] Each month block contains:
  - Month name header (e.g., "June 2026") — this is a text element
  - A grid of 35 date cells (5 rows × 7 columns, Mon–Sun) — each cell is a text element
- [ ] **Name every text element** in Canva using the naming convention below (this is what the API uses to find each cell):
  - Month headers: `month_1_header`, `month_2_header` ... `month_12_header`
  - Date cells: `month_1_day_1`, `month_1_day_2` ... `month_12_day_31`
  - Icon cells (small image element next to each date cell): `month_1_icon_1` ... `month_12_icon_31`
- [ ] Reserve a **branding area** (bottom strip or corner) — name this element `branding_area`
- [ ] Do NOT include a customer name anywhere on the template
- [ ] Export one copy as a PNG to verify it looks correct at full size
- [ ] Save the Canva design URL and the **Design ID** (visible in the URL: canva.com/design/[DESIGN_ID]/...)

#### Half Year Template (6 months)
- [ ] Duplicate the Full Year template and remove 6 months of month blocks
- [ ] Use the same naming convention: `month_1_header` through `month_6_header`, cells through `month_6_day_31`
- [ ] Save this Design ID separately

#### Icon Library
- [ ] In Canva, create a small reference sheet of icons you'll use — screenshot and save for reference:
  - 🎂 Birthday (primary)
  - 🧁 Birthday (alternate)
  - 🎉 Birthday (alternate)
  - 💕 Anniversary
  - ✈️ Trip start
  - 🏖️ Trip end / vacation
  - 🎒 School start/end
  - 📚 School event
  - 📅 Recurring
  - ⭐ Other
  - 🎄 Christmas / 🦃 Thanksgiving / 🎆 New Year's / 🐣 Easter (seasonal holidays)

---

## Phase 2: GHL Configuration

### Task 5: Build the GHL Landing Page 🟢

**What this does:** The page all social traffic lands on. Single goal: get them to book a call.

- [ ] In GHL: go to Sites → Funnels → New Funnel → "Calendar Sales Page"
- [ ] Page sections to include (top to bottom):
  1. **Hero:** Headline "Your Family's Whole Year — One Beautiful Calendar" + subheadline "Personalized with every birthday, trip, and event. Printed large. Ready for your wall." + CTA button: "Book Your Call — It's Free"
  2. **Product photos:** Show the calendar on a wall, in a frame, with a family around it (use your own or stock photos initially)
  3. **How it works:** 3 steps — "Call our AI in 15 minutes," "We build your calendar," "It ships to your door"
  4. **Pricing:** Full Year $59 / Half Year $39 (intro pricing) — simple table
  5. **FAQ:** "What if I need a correction?" / "How long does shipping take?" / "Does it start in January?"
  6. **Final CTA:** "Book Your Call" button → links to GHL calendar booking
- [ ] Set up a GHL **calendar** for call bookings: 20-minute slots, available Mon–Fri, your time zone
- [ ] Connect the "Book Your Call" button to this calendar
- [ ] Set the page as your link-in-bio destination

---

### Task 6: Set Up GHL DM Keyword Automation 🟢

**What this does:** When someone DMs a keyword on Instagram, GHL automatically replies with the booking link.

- [ ] In GHL: go to Automation → New Workflow → "Instagram DM Keyword Trigger"
- [ ] Set trigger: Instagram DM contains the word **"CALENDAR"** (all caps, case-insensitive)
- [ ] Action 1: Send Instagram DM reply:
  > "Hey! 🎉 I'm so excited to help you build your family's personalized calendar. Click here to book your free 15-minute call and we'll get all your dates loaded up: [LANDING PAGE URL]"
- [ ] Action 2: Add tag to contact: `instagram-dm-lead`
- [ ] Repeat setup for **TikTok** DMs if GHL supports it (check GHL's social integrations — TikTok support varies by GHL plan)
- [ ] Test by DMing your own account the word "CALENDAR" and confirming the auto-reply fires

---

### Task 7: Configure the GHL Voice Agent Call Script 🟢

**What this does:** Programs the AI voice agent to run the event collection call.

- [ ] In GHL: go to Voice AI → New Agent → "Calendar Event Collection"
- [ ] Set the agent's opening greeting:
  > "Hi [customer name]! I'm so excited to help you build your personalized family calendar. I'm going to walk you through a few quick categories — birthdays, trips, school events, and more — and by the end of our call, we'll have everything we need to create your beautiful calendar. Ready to get started?"
- [ ] Program the following **category sequence** (each category ends with an "anything else?" pass):

**Category 1 — Name & Address**
> "First, can I get your full name for the calendar? ... [If name sounds unusual]: Could you spell that for me so we make sure it's perfect on the calendar? ... And what's your shipping address? I'll need your street address, city, province or state, and postal or zip code."

**Category 2 — Template & Start Month**
> "Would you like a Full Year calendar — that's 12 months — or a Half Year, which covers 6 months? ... And what month would you like it to start? It defaults to next month, which would be [next month name] — does that work, or would you prefer a different start month?"

**Category 3 — Birthdays & Anniversaries**
> "Let's get all the birthdays and anniversaries! Tell me each person's name and their birthday. I'll make sure they're spelled correctly. ... [After each one]: Anyone else? ... Is there anything else for birthdays or anniversaries?"

**Category 4 — Trips & Vacations**
> "Any trips or vacations planned? Tell me the destination and the dates you'll be away. ... Anything else for trips?"

**Category 5 — School Events**
> "What about school? I'll want to know the first and last day of school, any school breaks, sports seasons, performances — anything school-related. ... Anything else for school events?"

**Category 6 — Recurring Appointments**
> "Any activities or appointments that happen regularly — weekly, monthly, or a few times a year? ... Anything else that repeats?"

**Category 7 — Other Events**
> "Finally, is there anything else at all you'd like on your calendar? Any holidays, special occasions, or dates that matter to your family? ... [Pause for response] ... Anything else?"

**Upsell**
> "One last thing — would you like to add a frame? We recommend a poster frame with a plexiglass front so your kids can find their birthdays and events easily, and you can use a dry-erase marker to make quick updates right on the glass. Want me to include frame options with your order confirmation?"

**Closing**
> "Amazing — I have everything I need! You're going to love this calendar. I'll send a payment link to your phone right now, and once that's processed, our team will get to work. You'll receive an email to review and approve your calendar design before it goes to print. Talk soon!"

- [ ] Set post-call action: trigger SMS payment link (configure payment link URL in GHL → Payments → Payment Links → create a link for $59 Full Year and $39 Half Year)
- [ ] Tag contact with `voice-call-complete` after the call ends
- [ ] Save the transcript to the contact record automatically (GHL does this by default for voice AI calls)

---

### Task 8: Set Up GHL Email Sequences 🟢

**What this does:** All automated emails the customer receives throughout the process.

#### Email A — Pre-Call Prep (sends when call is booked)
> **Subject:** "Your calendar call is booked! Here's what we'll cover 🗓️"
> **Body:** "We're so excited to build your family's calendar! On our call, we'll go through these categories together — no need to write anything down, just nice to have in mind: Birthdays & anniversaries, Trips & vacations, School events & breaks, Recurring activities, Any other important dates. See you soon! [Call date/time from GHL]"

#### Email B — Payment Link (sends immediately after call, if payment not yet received)
> Triggered by tag `voice-call-complete`
> **Subject:** "Your calendar is ready to be built — complete your order"
> **Body:** Payment link for the correct SKU amount + "Once payment is received, we'll start building your calendar right away."

#### Email C — Approval Ready (sent by owner trigger after their review — Step 4 in the system)
> **Subject:** "Click here to approve your personalised calendar design"
> **Body:**
> "Your calendar is ready to review! Before we send it to print, we'd love for you to take a look.
>
> **Important: Please open this on a computer** — your calendar has up to 365 date squares and you'll want to zoom in to check each month carefully.
>
> **How to zoom in:**
> - **Mac:** Hold Ctrl and scroll up with your mouse wheel, or pinch out on your trackpad
> - **PC:** Hold Ctrl and press + on your keyboard
> - **On the review page:** Click any month to zoom directly into it
>
> You have **72 hours** to review. If we don't hear from you, your calendar will auto-approve and go to print.
>
> [Large button: REVIEW AND APPROVE MY CALENDAR → links to approval page with unique token]"

#### Email D — 48-Hour Reminder
> Triggered 48 hours after Email C if no approval received
> **Subject:** "Reminder: Your calendar is waiting for your approval"
> **Body:** Same as Email C with "Reminder:" prefix. 24 hours remaining note added.

#### Email E — 72-Hour Last Chance
> Triggered 72 hours after Email C if no approval received
> **Subject:** "Last chance — your calendar prints in 24 hours"
> **Body:** "Your calendar will be sent to print in 24 hours. Click here to make any last-minute changes before it's finalized. [Approval button]"

#### Email F — Order Confirmed (after approval)
> **Subject:** "Your calendar is on its way to the printer! 🎉"
> **Body:** "Woohoo! Your personalized calendar has been approved and sent to print. You'll receive a tracking number within 1–2 business days.
>
> While you wait — here are the frames we recommend so it's ready to hang the moment it arrives:
> - [Black frame — affiliate link]
> - [Silver frame — affiliate link]
> - [Wood frame — affiliate link]
> - [Gold frame — affiliate link]
>
> Don't forget dry-erase markers so your family can write on the plexiglass: [affiliate link]
>
> Your calendar is printed on archival paper — frame it behind plexiglass to keep it looking great for years."

- [ ] Build all 6 emails in GHL → Email Templates
- [ ] Set up automation triggers for Emails A, B, D, E (C and F are triggered by Make.com)

---

## Phase 3: Automation Pipeline

### Task 9: Validate Canva API for Template Editing 🟡

**What this does:** Confirms the Canva API can actually place text in individual date cells before you build the full pipeline around it.

- [ ] In Canva: go to Developer settings → generate an **API token** (requires Canva Pro)
- [ ] Note your Full Year template **Design ID** from Task 4
- [ ] In Make.com: create a test scenario with a single HTTP module that calls:
  ```
  POST https://api.canva.com/rest/v1/designs/{DESIGN_ID}/autofill
  Authorization: Bearer {YOUR_CANVA_TOKEN}
  Content-Type: application/json

  {
    "data": {
      "month_1_header": { "type": "text", "text": "June 2026" },
      "month_1_day_1": { "type": "text", "text": "🎂 Matt's Birthday" },
      "branding_area": { "type": "text", "text": "YourBrandName.com" }
    }
  }
  ```
- [ ] Run the scenario and open the resulting design in Canva — verify the text appears in the correct cells
- [ ] **If it works:** proceed with the pipeline. **If it fails:** switch to the HTML/Puppeteer approach (see Task 9-B at the end of this document)
- [ ] Export the test design as a PDF and verify print resolution at 24×36"

---

### Task 10: Build Make.com Scenario 1 — Call → Claude → Canva → Owner Notification 🟡

**What this does:** The core automation. Runs every time a voice call completes and payment is confirmed.

**Trigger:** GHL webhook fires when contact receives tag `payment-received`

- [ ] In Make.com: New Scenario → "Calendar Pipeline"
- [ ] **Module 1 — Trigger:** GHL Webhook → filter for tag = `payment-received`
- [ ] **Module 2 — Get transcript:** GHL → Get Contact → retrieve the call transcript from the contact record
- [ ] **Module 3 — Claude API call:**
  - HTTP Module → POST to `https://api.anthropic.com/v1/messages`
  - Headers: `x-api-key: {CLAUDE_API_KEY}`, `anthropic-version: 2023-06-01`
  - Body:
  ```json
  {
    "model": "claude-sonnet-4-6",
    "max_tokens": 2048,
    "system": "You are a data extraction assistant for a personalized calendar business. Given a voice call transcript, extract all event information and return ONLY valid JSON with no other text. Use this exact schema:\n\n{\n  \"customer\": {\n    \"name\": \"string\",\n    \"address\": {\n      \"street\": \"string\",\n      \"city\": \"string\",\n      \"state_province\": \"string\",\n      \"postal_code\": \"string\",\n      \"country\": \"US or CA\"\n    }\n  },\n  \"order\": {\n    \"sku\": \"FULL_YEAR or HALF_YEAR\",\n    \"start_month\": \"YYYY-MM\",\n    \"holiday_set\": \"US or CA\"\n  },\n  \"events\": [\n    {\n      \"month\": 1,\n      \"day\": 15,\n      \"label\": \"Matt's Birthday\",\n      \"type\": \"birthday\",\n      \"icon\": \"🎂\",\n      \"recurring_annual\": true\n    }\n  ],\n  \"upsell\": {\n    \"frame_interest\": true\n  }\n}\n\nRules:\n- holiday_set matches country (US → US, CA → CA)\n- For trips: create two events — trip_start (✈️) on departure date and trip_end (🏖️) on return date\n- Vary birthday icons: use 🎂, 🧁, and 🎉 across different people\n- recurring_annual: true for birthdays/anniversaries, false for one-time events\n- If year not specified, use the calendar start year; if month has passed in start year, use start year + 1\n- Do not extract holidays from the transcript — they are added separately\n- If a name was spelled out on the call, use that exact spelling",
    "messages": [
      {
        "role": "user",
        "content": "Extract events from this call transcript:\n\n{{transcript}}"
      }
    ]
  }
  ```
- [ ] **Module 4 — Parse JSON:** JSON Parse module → parse Claude's response content
- [ ] **Module 5 — Add US/Canadian holidays:** Use a Make.com data store containing the current year's public holidays for US and Canada. Match on `holiday_set` and add all holidays to the events array with appropriate icons.
- [ ] **Module 6 — Canva API call:** HTTP POST to Canva autofill endpoint (same as Task 9 test, but with all events mapped to correct month/day cells)
- [ ] **Module 7 — Export PDF:** HTTP POST to Canva export endpoint:
  ```
  POST https://api.canva.com/rest/v1/exports
  {
    "design_id": "{DESIGN_ID}",
    "format": "pdf",
    "export_quality": "pro"
  }
  ```
- [ ] **Module 8 — Store PDF URL:** Save the exported PDF URL to the GHL contact record (custom field: `calendar_pdf_url`)
- [ ] **Module 9 — Generate approval token:** Create a unique token (UUID) and save to GHL contact (custom field: `approval_token`)
- [ ] **Module 10 — Notify owner:** Send email to your address with:
  - Customer name
  - Link to the PDF
  - Link to the Canva design (for edits if needed)
  - A button: "Approve — Send to Customer" → triggers Module 11
- [ ] **Module 11 (conditional) — Owner approves:** Webhook receives owner approval → triggers GHL to send Email C (approval email) to the customer with their unique approval page URL: `https://[your-approval-page-domain]/approve?token={approval_token}`

---

### Task 11: Build the US + Canadian Holiday Data Store 🟡

**What this does:** Provides the holidays that Claude doesn't extract from the transcript.

- [ ] In Make.com: Data Stores → New Data Store → "Public Holidays"
- [ ] Structure: `{ country: "US", year: 2026, holidays: [ { month: 1, day: 1, label: "New Year's Day", icon: "🎆" }, ... ] }`
- [ ] Add **US federal holidays** for 2026 and 2027 (two years to cover rolling start calendars):
  - Jan 1 New Year's Day 🎆, Jan 19 MLK Day, Feb 16 Presidents Day, May 25 Memorial Day, Jun 19 Juneteenth, Jul 4 Independence Day 🎆, Sep 7 Labor Day, Oct 12 Columbus Day, Nov 11 Veterans Day, Nov 26 Thanksgiving 🦃, Dec 25 Christmas 🎄
- [ ] Add **Canadian statutory holidays** for 2026 and 2027:
  - Jan 1 New Year's Day 🎆, Apr 3 Good Friday 🐣, May 18 Victoria Day, Jul 1 Canada Day 🎆, Sep 7 Labour Day, Oct 12 Thanksgiving 🦃, Nov 11 Remembrance Day, Dec 25 Christmas 🎄, Dec 26 Boxing Day
- [ ] Note: provincial holidays (Family Day, Civic Holiday, etc.) are not included in v1 — add as a future enhancement

---

### Task 12: Build Make.com Scenario 2 — Approval Timer + Auto-Approve 🟡

**What this does:** Manages the 72-hour approval window and auto-approves if the customer doesn't respond.

- [ ] In Make.com: New Scenario → "Approval Timer"
- [ ] **Trigger:** GHL webhook fires when Email C is sent (tag: `approval-email-sent` added to contact)
- [ ] **Module 1:** Schedule module → wait 48 hours
- [ ] **Module 2:** Check GHL contact for `approval_status` field → if still `pending`: trigger GHL to send Email D (reminder)
- [ ] **Module 3:** Wait another 24 hours (72 hours total)
- [ ] **Module 4:** Check again → if still `pending`: trigger GHL to send Email E (last chance) + set `auto_approve_scheduled: true`
- [ ] **Module 5:** Wait another 24 hours (96 hours total)
- [ ] **Module 6:** If still `pending`: set `approval_status: auto_approved` → proceed to Scenario 3 (Gelato order)

---

### Task 13: Build Make.com Scenario 3 — Approval → Gelato Order 🟡

**What this does:** Places the Gelato print order the moment the customer (or auto-timer) approves.

**Trigger:** Webhook from approval page OR auto-approve from Scenario 2

- [ ] In Make.com: New Scenario → "Gelato Fulfillment"
- [ ] **Module 1 — Trigger:** Webhook receives `{ token: "...", approved: true }`
- [ ] **Module 2 — Get contact:** Look up GHL contact by approval token → retrieve PDF URL + shipping address
- [ ] **Module 3 — Gelato API order:**
  ```
  POST https://order.gelatoapis.com/v4/orders
  X-API-KEY: {GELATO_API_KEY}
  Content-Type: application/json

  {
    "orderType": "order",
    "orderReferenceId": "{GHL_CONTACT_ID}",
    "customerReferenceId": "{GHL_CONTACT_ID}",
    "currency": "USD",
    "items": [
      {
        "itemReferenceId": "calendar-001",
        "productUid": "poster_24x36_hd_170gsm_170gsm",
        "files": [
          {
            "type": "default",
            "url": "{CALENDAR_PDF_URL}"
          }
        ],
        "quantity": 1
      }
    ],
    "shipmentMethodUid": "express",
    "shippingAddress": {
      "firstName": "{CUSTOMER_FIRST_NAME}",
      "lastName": "{CUSTOMER_LAST_NAME}",
      "addressLine1": "{STREET}",
      "city": "{CITY}",
      "state": "{STATE_PROVINCE}",
      "postCode": "{POSTAL_CODE}",
      "country": "{COUNTRY_CODE}"
    },
    "billingAddress": { ... same as shipping ... }
  }
  ```
  **Note:** Verify the exact `productUid` for 24×36" in Gelato's product catalog — it may differ from the example above.
- [ ] **Module 4:** Update GHL contact: `approval_status: approved`, `gelato_order_id: {ORDER_ID}`
- [ ] **Module 5:** Trigger GHL to send Email F (order confirmed with frame affiliate links)

---

## Phase 4: Custom Approval Page

### Task 14: Build the Custom Approval Page 🔴 Developer Required

**What this does:** The interactive web page where customers zoom into their calendar, preview frame styles, click to request corrections, and approve for print.

**Files to create:**
- `approval-page/index.html` — main page
- `approval-page/styles.css` — layout and frame overlay styles
- `approval-page/app.js` — all interactivity (frame selector, click grid, corrections, approve)
- `approval-page/frames/black.png` — black frame overlay image (transparent center)
- `approval-page/frames/silver.png` — silver frame overlay
- `approval-page/frames/wood.png` — wood frame overlay
- `approval-page/frames/gold.png` — gold frame overlay

**Deployment:** Host on any static host (Netlify free tier, Vercel free tier, or GHL custom page). The page reads the customer's `token` from the URL query string.

---

- [ ] **Step 1: Create the frame overlay images**

Each frame image is a 24×36" PNG with a **transparent center** (the calendar shows through) and a colored/textured border representing the frame. These can be created in Canva or Photoshop at 800×1067px (proportional to 24×36).

Create 4 frame PNGs: `black.png`, `silver.png`, `wood.png`, `gold.png`.
Save to `approval-page/frames/`.

---

- [ ] **Step 2: Create `approval-page/index.html`**

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Review Your Calendar</title>
  <link rel="stylesheet" href="styles.css">
</head>
<body>
  <div id="app">
    <header>
      <h1>Review Your Personalised Calendar</h1>
      <p class="desktop-note">⚠️ Best viewed on a computer — zoom in to check each month carefully.</p>
      <div class="zoom-instructions">
        <strong>How to zoom in:</strong>
        Mac: Hold Ctrl + scroll up, or pinch out on trackpad &nbsp;|&nbsp;
        PC: Hold Ctrl and press + &nbsp;|&nbsp;
        Click any month below to zoom in directly.
      </div>
    </header>

    <section id="frame-selector">
      <h2>Preview with a frame</h2>
      <div class="frame-options">
        <button class="frame-btn active" data-frame="none" onclick="selectFrame('none')">No frame</button>
        <button class="frame-btn" data-frame="black" onclick="selectFrame('black')">Black</button>
        <button class="frame-btn" data-frame="silver" onclick="selectFrame('silver')">Silver</button>
        <button class="frame-btn" data-frame="wood" onclick="selectFrame('wood')">Wood</button>
        <button class="frame-btn" data-frame="gold" onclick="selectFrame('gold')">Gold</button>
      </div>
      <div id="frame-affiliate-links" style="display:none;">
        <p>Get this frame on Amazon:</p>
        <div id="affiliate-link-container"></div>
      </div>
    </section>

    <section id="calendar-viewer">
      <div id="calendar-wrapper">
        <img id="calendar-img" src="" alt="Your personalized calendar" />
        <img id="frame-overlay" src="" alt="" style="display:none;" />
        <div id="correction-grid"></div>
      </div>
    </section>

    <section id="corrections-panel" style="display:none;">
      <h3>Correction Requests</h3>
      <ul id="corrections-list"></ul>
    </section>

    <section id="approve-section">
      <p>Happy with everything? Send it to print!</p>
      <button id="approve-btn" onclick="submitApproval()">Looks perfect — send to print! 🎉</button>
      <p class="auto-approve-note">Your calendar will auto-approve in <span id="time-remaining"></span> if no action is taken.</p>
    </section>
  </div>

  <div id="correction-modal" style="display:none;">
    <div class="modal-box">
      <h3 id="modal-title">Request a correction</h3>
      <p id="modal-current">Current: <span id="current-text"></span></p>
      <label>What should it say?</label>
      <input type="text" id="correction-input" placeholder="Type the correct text here" />
      <div class="modal-actions">
        <button onclick="submitCorrection()">Submit Correction</button>
        <button onclick="closeModal()">Cancel</button>
      </div>
    </div>
  </div>

  <div id="confirm-modal" style="display:none;">
    <div class="modal-box">
      <h3>🎉 Your calendar is going to print!</h3>
      <p>We'll send you a tracking number within 1–2 business days. Keep an eye on your email!</p>
      <p>While you wait — grab your frame so it's ready when your calendar arrives:</p>
      <div id="confirm-affiliate-links"></div>
    </div>
  </div>

  <script src="app.js"></script>
</body>
</html>
```

---

- [ ] **Step 3: Create `approval-page/styles.css`**

```css
* { box-sizing: border-box; margin: 0; padding: 0; }
body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; background: #f5f5f5; color: #222; }

header { padding: 2rem; text-align: center; background: white; border-bottom: 1px solid #eee; }
header h1 { font-size: 1.8rem; margin-bottom: 0.5rem; }
.desktop-note { color: #e67e00; font-weight: 600; margin: 0.5rem 0; }
.zoom-instructions { font-size: 0.85rem; color: #666; margin-top: 0.5rem; }

#frame-selector { padding: 1.5rem 2rem; background: white; border-bottom: 1px solid #eee; }
#frame-selector h2 { margin-bottom: 1rem; }
.frame-options { display: flex; gap: 0.75rem; flex-wrap: wrap; }
.frame-btn { padding: 0.5rem 1.25rem; border: 2px solid #ccc; border-radius: 6px; background: white; cursor: pointer; font-size: 0.95rem; }
.frame-btn.active { border-color: #333; background: #333; color: white; }
#frame-affiliate-links { margin-top: 1rem; padding: 1rem; background: #f9f9f9; border-radius: 6px; }

#calendar-viewer { padding: 2rem; display: flex; justify-content: center; }
#calendar-wrapper { position: relative; display: inline-block; }
#calendar-img { display: block; max-width: 100%; cursor: zoom-in; }
#frame-overlay { position: absolute; top: 0; left: 0; width: 100%; height: 100%; pointer-events: none; }
#correction-grid { position: absolute; top: 0; left: 0; width: 100%; height: 100%; }
.correction-cell { position: absolute; cursor: pointer; }
.correction-cell:hover { background: rgba(255, 200, 0, 0.25); border: 1px dashed #f59e0b; }
.correction-cell.has-correction { background: rgba(239, 68, 68, 0.15); border: 1px solid #ef4444; }

#corrections-panel { padding: 1.5rem 2rem; background: #fff3cd; border-top: 2px solid #f59e0b; }
#corrections-list { margin-top: 0.75rem; padding-left: 1.25rem; }
#corrections-list li { margin-bottom: 0.4rem; font-size: 0.9rem; }

#approve-section { padding: 2rem; text-align: center; background: white; border-top: 1px solid #eee; }
#approve-btn { background: #22c55e; color: white; border: none; padding: 1rem 2.5rem; font-size: 1.2rem; border-radius: 8px; cursor: pointer; margin: 1rem 0; }
#approve-btn:hover { background: #16a34a; }
.auto-approve-note { font-size: 0.8rem; color: #888; margin-top: 0.5rem; }

#correction-modal, #confirm-modal { position: fixed; inset: 0; background: rgba(0,0,0,0.5); display: flex; align-items: center; justify-content: center; z-index: 100; }
.modal-box { background: white; padding: 2rem; border-radius: 10px; max-width: 420px; width: 90%; }
.modal-box h3 { margin-bottom: 1rem; }
.modal-box input { width: 100%; padding: 0.6rem; border: 1px solid #ccc; border-radius: 4px; margin: 0.5rem 0 1rem; font-size: 1rem; }
.modal-actions { display: flex; gap: 0.75rem; }
.modal-actions button { flex: 1; padding: 0.6rem; border: none; border-radius: 6px; cursor: pointer; font-size: 0.95rem; }
.modal-actions button:first-child { background: #333; color: white; }
.modal-actions button:last-child { background: #eee; }
```

---

- [ ] **Step 4: Create `approval-page/app.js`**

```javascript
// Configuration — update these values before deploying
const CONFIG = {
  makeWebhookApprove: 'https://hook.make.com/YOUR_APPROVE_WEBHOOK_ID',
  makeWebhookCorrection: 'https://hook.make.com/YOUR_CORRECTION_WEBHOOK_ID',
  affiliateLinks: {
    black: { label: 'Black Frame (Amazon)', url: 'YOUR_BLACK_FRAME_AFFILIATE_URL' },
    silver: { label: 'Silver Frame (Amazon)', url: 'YOUR_SILVER_FRAME_AFFILIATE_URL' },
    wood: { label: 'Wood Frame (Amazon)', url: 'YOUR_WOOD_FRAME_AFFILIATE_URL' },
    gold: { label: 'Gold Frame (Amazon)', url: 'YOUR_GOLD_FRAME_AFFILIATE_URL' },
  },
  // Calendar grid layout — pixel percentages relative to image dimensions
  // Update these to match your actual Canva template layout
  // Format: { month: N, day: D, x: leftPct, y: topPct, w: widthPct, h: heightPct }
  // x/y/w/h are 0–100 percentages of the calendar image dimensions
  gridCells: [] // Populated by generateGrid() below
};

// Generate the grid of clickable cells based on your template layout.
// This function must be updated to match your actual Canva template design.
// These values are examples for a 3-column × 4-row month layout.
function generateGrid() {
  const cells = [];
  const monthCols = 3;
  const monthRows = 4;
  const monthW = 100 / monthCols;        // each month column = 33.33% wide
  const monthH = 100 / monthRows;        // each month row = 25% tall
  const headerH = 3;                     // % of month height used by month header
  const dayCols = 7;                     // Mon–Sun
  const dayRows = 5;                     // max 5 week rows per month
  const dayW = monthW / dayCols;
  const dayH = (monthH - headerH) / dayRows;

  for (let mRow = 0; mRow < monthRows; mRow++) {
    for (let mCol = 0; mCol < monthCols; mCol++) {
      const monthNum = mRow * monthCols + mCol + 1;
      const mX = mCol * monthW;
      const mY = mRow * monthH;
      for (let dRow = 0; dRow < dayRows; dRow++) {
        for (let dCol = 0; dCol < dayCols; dCol++) {
          const dayNum = dRow * dayCols + dCol + 1;
          cells.push({
            month: monthNum,
            day: dayNum,
            x: mX + dCol * dayW,
            y: mY + headerH + dRow * dayH,
            w: dayW,
            h: dayH
          });
        }
      }
    }
  }
  return cells;
}

// State
let orderData = null;
let corrections = [];
let selectedFrame = 'none';

// Init
async function init() {
  const params = new URLSearchParams(window.location.search);
  const token = params.get('token');
  if (!token) { document.getElementById('app').innerHTML = '<p>Invalid link.</p>'; return; }

  // Fetch order data from Make.com (set up a Make.com webhook that returns order JSON when given a token)
  const res = await fetch(`https://hook.make.com/YOUR_DATA_FETCH_WEBHOOK?token=${token}`);
  orderData = await res.json();

  document.getElementById('calendar-img').src = orderData.calendarImageUrl;
  buildCorrectionGrid();
  startCountdown(orderData.approvalDeadline);
}

function buildCorrectionGrid() {
  const grid = document.getElementById('correction-grid');
  const cells = generateGrid();
  cells.forEach(cell => {
    const div = document.createElement('div');
    div.className = 'correction-cell';
    div.style.left = cell.x + '%';
    div.style.top = cell.y + '%';
    div.style.width = cell.w + '%';
    div.style.height = cell.h + '%';
    div.dataset.month = cell.month;
    div.dataset.day = cell.day;
    div.onclick = () => openCorrectionModal(cell.month, cell.day);
    grid.appendChild(div);
  });
}

function selectFrame(frame) {
  selectedFrame = frame;
  document.querySelectorAll('.frame-btn').forEach(b => b.classList.remove('active'));
  document.querySelector(`[data-frame="${frame}"]`).classList.add('active');
  const overlay = document.getElementById('frame-overlay');
  if (frame === 'none') {
    overlay.style.display = 'none';
    document.getElementById('frame-affiliate-links').style.display = 'none';
  } else {
    overlay.src = `frames/${frame}.png`;
    overlay.style.display = 'block';
    const links = document.getElementById('frame-affiliate-links');
    links.style.display = 'block';
    const container = document.getElementById('affiliate-link-container');
    const link = CONFIG.affiliateLinks[frame];
    container.innerHTML = `<a href="${link.url}" target="_blank" rel="noopener">${link.label} →</a>`;
  }
}

let activeCell = null;

function openCorrectionModal(month, day) {
  activeCell = { month, day };
  document.getElementById('modal-title').textContent = `Correction for Month ${month}, Day ${day}`;
  const existing = corrections.find(c => c.month === month && c.day === day);
  document.getElementById('current-text').textContent = existing ? existing.correction : '(no correction yet)';
  document.getElementById('correction-input').value = '';
  document.getElementById('correction-modal').style.display = 'flex';
}

function closeModal() {
  document.getElementById('correction-modal').style.display = 'none';
  activeCell = null;
}

function submitCorrection() {
  const text = document.getElementById('correction-input').value.trim();
  if (!text) return;
  const existing = corrections.findIndex(c => c.month === activeCell.month && c.day === activeCell.day);
  if (existing >= 0) {
    corrections[existing].correction = text;
  } else {
    corrections.push({ month: activeCell.month, day: activeCell.day, correction: text });
  }
  // Mark cell visually
  document.querySelectorAll('.correction-cell').forEach(el => {
    if (parseInt(el.dataset.month) === activeCell.month && parseInt(el.dataset.day) === activeCell.day) {
      el.classList.add('has-correction');
    }
  });
  updateCorrectionsList();
  closeModal();

  // Send correction to Make.com immediately
  fetch(CONFIG.makeWebhookCorrection, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ token: orderData.token, month: activeCell.month, day: activeCell.day, correction: text })
  });
}

function updateCorrectionsList() {
  const panel = document.getElementById('corrections-panel');
  const list = document.getElementById('corrections-list');
  if (corrections.length === 0) { panel.style.display = 'none'; return; }
  panel.style.display = 'block';
  list.innerHTML = corrections.map(c =>
    `<li>Month ${c.month}, Day ${c.day}: "${c.correction}"</li>`
  ).join('');
}

function submitApproval() {
  if (corrections.length > 0) {
    if (!confirm(`You have ${corrections.length} correction(s) pending. Are you sure you want to approve? The corrections have already been sent to our team.`)) return;
  }
  fetch(CONFIG.makeWebhookApprove, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ token: orderData.token, approved: true, frame: selectedFrame })
  }).then(() => {
    document.getElementById('correction-modal').style.display = 'none';
    const modal = document.getElementById('confirm-modal');
    const links = Object.values(CONFIG.affiliateLinks)
      .map(l => `<a href="${l.url}" target="_blank" rel="noopener">${l.label}</a>`)
      .join('<br>');
    document.getElementById('confirm-affiliate-links').innerHTML = links;
    modal.style.display = 'flex';
  });
}

function startCountdown(deadlineISO) {
  const deadline = new Date(deadlineISO);
  const el = document.getElementById('time-remaining');
  function update() {
    const diff = deadline - new Date();
    if (diff <= 0) { el.textContent = '0 hours'; return; }
    const h = Math.floor(diff / 3600000);
    const m = Math.floor((diff % 3600000) / 60000);
    el.textContent = `${h}h ${m}m`;
  }
  update();
  setInterval(update, 60000);
}

init();
```

---

- [ ] **Step 5: Deploy the approval page**
  - Create a free account at netlify.com
  - Drag the `approval-page/` folder into Netlify's deploy dropzone
  - Note your Netlify URL (e.g., `https://your-calendar-approval.netlify.app`)
  - Update Make.com Scenario 1 Module 11 to use this URL when sending Email C

- [ ] **Step 6: Create the two Make.com data-fetch webhooks** (referenced in `app.js`)
  - Webhook 1: receives `token` → looks up GHL contact → returns `{ calendarImageUrl, approvalDeadline, token }` as JSON
  - Webhook 2: receives correction data → adds to a corrections Google Sheet or GHL note on the contact record

- [ ] **Step 7: Test the approval page end-to-end**
  - Load the page with a test token
  - Verify the calendar image loads
  - Click a date cell → verify the correction popup opens with correct month/day
  - Submit a correction → verify it appears in your Make.com/GHL
  - Select each frame option → verify overlay changes and affiliate link appears
  - Click "Looks perfect — send to print!" → verify Make.com Scenario 3 is triggered

---

## Phase 5: Testing & Launch

### Task 15: End-to-End Test Run 🟢

**What this does:** Validates the complete system before going live with real customers.

- [ ] Call your own voice agent number and provide a realistic set of events (use a family member's events if helpful)
- [ ] Confirm the call transcript appears on the GHL contact record
- [ ] Trigger Make.com Scenario 1 manually and verify:
  - Claude extracts all events correctly from the transcript
  - Canva template is populated with correct dates and icons
  - PDF export looks correct at full resolution
  - Owner notification email arrives with PDF link
- [ ] Click "Approve" in the owner notification → verify customer approval email fires (Email C)
- [ ] Open the approval page URL → verify calendar displays, frame selector works, click-to-correct works
- [ ] Click "Looks perfect — send to print!" → verify Make.com Scenario 3 triggers
- [ ] Confirm Gelato order is placed (check Gelato dashboard)
- [ ] Confirm Email F (order confirmed with affiliate links) arrives

**Fix any failures before proceeding to Task 16.**

---

### Task 16: Influencer Gifting + Launch 🟢

**What this does:** Your go-to-market moment.

- [ ] Identify 3–5 mom influencers in your niche (family organization, home decor, mom life) with 5K–100K followers — micro-influencers convert better than mega-influencers for this product
- [ ] DM each influencer personally: offer a free custom calendar in exchange for an honest post showing the calendar on their wall
- [ ] Run each influencer through the voice agent call (you can manually trigger their orders) → create their calendars → ship to them
- [ ] Brief them: show the calendar unboxing, show it on the wall in a frame, show kids pointing to their birthdays
- [ ] Ask them to use your DM keyword in their post caption so followers can DM to order
- [ ] Monitor DMs and landing page traffic after each post
- [ ] Once 3+ influencer posts are live and you have your first paying orders:
  - [ ] Activate Instagram/TikTok posting schedule (3–5 posts/week)
  - [ ] Start collecting testimonials and photos from customers
  - [ ] After 15–20 orders: raise prices to target tier
  - [ ] After 15–20 orders + testimonials in hand: launch paid search ads targeting **"big ass calendar"**, "large family wall calendar", "personalized wall calendar" — Google Ads and/or TikTok Spark Ads using your best-performing organic content

---

## Appendix: Canva API Fallback (Task 9-B)

If the Canva API cannot reliably populate individual date cells, use this fallback approach instead of the Canva API for template population.

**What changes:** Make.com Scenario 1 Module 6 (Canva API call) is replaced by:
1. Claude API generates a complete HTML calendar document (populated with all events and icons)
2. Make.com sends the HTML to a headless browser service (e.g., Browserless.io, ~$10/mo) which renders it to a PDF at 24×36" resolution
3. The PDF is used for all subsequent steps (owner review, approval page, Gelato) — identical to the Canva approach

The HTML calendar template must be built by a developer to match the visual design of your Canva templates. This is more development work upfront but more reliable for complex date-cell population.
