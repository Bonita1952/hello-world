# Harmony for Youth — Website Project Brief

The single source of truth for this build. Read this first in any new session.

**Client:** Cathy D'Angela — Harmony for Youth (registered Canadian charity:
"Harmony and Music Education for Youth in Sarnia/Lambton Inc."), Sarnia, Ontario.
**Package:** Essentials Website — $1,900 + HST ($2,147 total). Deposit paid; board approved.
**Target:** Live in ~10 days (~Sept 8, 2026).
**Prepared by:** Kate Humphreys · Kate Ecommerce · kate@kateecommerce.com

---

## Guiding principle — full ownership

Every part of this project — domain, hosting, email, and all accounts — is set up
**in Harmony's name and under Harmony's control**. This is the core promise of the
proposal (the org was previously locked out of its old site/email). It is why we
build an owned static site on a free host, not a vendor-locked platform like Wix.

---

## Tech stack

- **Framework:** Astro 4 + Tailwind CSS 3 (fast, static, mobile-first).
- **Hosting:** Netlify or Cloudflare Pages (free tier), in Harmony's account.
- **Forms:** Netlify Forms → email to Cathy + append to a Google Sheet.
- **Donations:** Zeffy embed (zero-fee, auto tax receipts, "in honour of" option).
- **Design step:** Homepage mockup via Claude Design → Cathy approves → build in code.

Local dev: `npm install` then `npm run dev`. Build: `npm run build` → `dist/`.

---

## Brand

- **Colours (confirmed by Cathy):** dark navy blue + mustard yellow.
  - Navy `#1B2A4A` (deep `#141F38`, soft `#2C3E63`)
  - Mustard `#E0A526` (deep `#C88F16`)
  - Warm white ground `#F7F4EC`
  - Tokens live in `tailwind.config.mjs` (`navy`, `mustard`, `cream`).
- **Type:** Fraunces (display) + IBM Plex Sans (body), via Google Fonts.
- **Feel:** warm, welcoming, community-minded; clean and modern; accessible (AA).
- **Design reference:** Big Brothers Big Sisters Sarnia
  (https://sarnia.bigbrothersbigsisters.ca/) — slowly rotating homepage photos,
  top menu tabs, easy navigation, Donate & Volunteer given prominence.

---

## Sitemap / navigation (exactly as Cathy asked)

- **Home** — rotating hero photos, mission line, quick links to Programs / Donate /
  Volunteer, sponsor strip.
- **About Us** — The Beginning · Mission · Our Board · Our Sponsors · Contact Us
- **Programs** — current classes (with sponsor + a "Register" button beside any
  class that isn't full) · classes we've offered before · calendar of programs
- **Events** — each event / fundraiser gets its own clickable page with details.
- **How to Help** — Donate · Volunteer · Sponsor a Program or Event
- **Fright Night** — links out to the standalone Fright Night microsite.

A sitewide **Donate** button appears in the header and footer on every page.

---

## Programs

**Currently offered:** Ukulele (Mondays 6:30–7:30pm), Guitar, Keyboarding, Vocal Pro.
**Also on the registration form:** cooking/baking, sewing, drawing, watercolour
painting, games drop-in program.
**Dropped** (were in older materials): choir, harmonica, STOMP.

Class descriptions (from Cathy):
- **Ukulele** — beginner basics: how to hold it, tune the G-C-E-A strings, read
  simple chord diagrams, first open chords, basic down-and-up strumming.
- **Guitar** — posture, tuning, basic open chords, simple strumming, reading chord
  charts and tabs, playing a first song.
- **Keyboarding** — keyboard layout, posture, finger numbering, basic theory, hand
  coordination, black-key landmarks, first melodies/chords; pick your own song.
- **Vocal Pro** — healthy technique, breath control, posture/body awareness,
  performance quality. *(Get the full paragraph from Cathy.)*

---

## Forms (three)

All signable online (no printing required); print-ready PDF versions also provided.
Each submission → emailed to Cathy **and** appended to one Google Sheet **and**
optionally saved to a Google Drive folder. Paper forms can be added to the same sheet.

1. **Registration** — updates requested: longer answer fields (email, address, etc.);
   updated class list (above).
2. **Anti-Bullying Pledge**
3. **Pay It Forward**

---

## Donations — Zeffy

Sitewide Donate button → Zeffy. Zero platform fees, automatic CRA-compliant receipts.
Cathy has signed up and enabled the **"in honour of"** option; she still needs to link
Harmony's bank account. Embed/test the button once she shares the form link.

---

## Sponsors (footer, site-wide)

Logos supplied by Cathy — to be added to `src/components/Footer.astro`:
- Optimist International
- Jackpot Time
- UNIFOR Local 914

---

## Fright Night microsite (goodwill gift — free)

Standalone searchable one-pager for Harmony's annual haunted-house fundraiser:
location, hours, theme, sponsors, link back to the main site. SEO for terms like
"Sarnia Fright Night." Harmony buys and owns the domain (e.g. frightnightsarnia.ca).

---

## Domain & email

- **Website domain:** `harmony4youth.ca` (confirmed with Kate; register in Harmony's
  name). Also grab `harmony4youth.com` to redirect. *(Note: the formal proposal had
  written `harmony4youthsarnia.com`; `harmony4youth.ca` is the agreed choice.)*
- **Email:** `admin@harmony4youth.ca` on Google Workspace (~$8.40 CAD/address/mo,
  billed directly to Harmony). Proposal allows up to 3 addresses (e.g. info@, cathy@,
  registration@).
- **Old, locked-out assets:** `harmonyforyouth.ca` / `admin@harmonyforyouth.ca`. If
  ever recovered, set up email forwarding + a 301 redirect to the new site.

---

## Open items / still needed from Cathy

- [ ] Zeffy donation form link (once bank account is linked).
- [ ] Board member names, roles, and the "The Beginning" founding story.
- [ ] Full Vocal Pro class description.
- [ ] Current PDFs of the three existing forms (so rebuilds miss nothing).
- [ ] Sponsor logo image files.
- [ ] Confirm which email addresses to create.

---

## Handover (at launch)

- Deploy to Harmony's own hosting + domain; set up Google Workspace email.
- Record Loom training videos so Cathy can manage the site independently.
- Two rounds of revisions included. Collect balance on completion.
