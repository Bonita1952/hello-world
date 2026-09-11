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

## Scope — FINAL: Essentials, $2,147 (confirmed)

Accepted deal = the **Essentials proposal** (`Harmony_Website_Proposal_Essentials_Aug2026`,
described in Kate's Aug 18 email). **One phase. Total $2,147 incl. HST.**
The two-phase "Revised" PDF dated Aug 11 ($3,164, with Google Business + board pages) is
**superseded — not the accepted version.**

**In scope:** the website (pages per sitemap), the three forms (fill + sign online),
**one** business email address, online donations (Zeffy), full ownership setup, Loom
training, and the Fright Night microsite (goodwill gift, free).

**Deliberately excluded to keep cost down** (per the Essentials proposal): Google Business
Profile listing, Google Analytics, and extra pages (a dedicated events page, individual
board bios).

> **How this squares with Cathy's menu:** her menus email asks for Events and Our Board.
> The anchor model keeps both **lean and in-scope** — Events as a single list page, Our
> Board as a section with a simple list. Full **individual event pages** or **individual
> board bios** would be the excluded "extra pages," i.e. a paid add-on if Cathy wants them.

Source documents reviewed: revised/essentials proposal (Aug 2026), April 2026 proposal,
and Cathy's emails — menus, class descriptions, Vocal Pro, form updates, sponsors, Zeffy,
colours. *(Two Aug 18 email attachments — the revised proposal PDF and the printable forms
PDF — exist only in email; scope was confirmed from the email body + the matching Drive
copy. Get `Harmony_Forms_Printable.pdf` into Drive to extract exact form fields.)*

---

## Build progress (as of Sept 4, 2026)

Homepage + all five section pages are now built with real content (not stubs):

- **Home** (`/`) — rotating hero, mission, stories, news, get-involved. *(Photos/stories
  still placeholders until Cathy confirms.)*
- **Programs** (`/programs`) — full class descriptions (Ukulele, Guitar, Keyboarding,
  Vocal Pro) with Open/Full + Register buttons; arts classes under "Classes We've
  Offered"; schedule table. Sponsor line reads "Sponsorship available" until Cathy
  confirms each class's sponsor.
- **Register** (`/register`) — all **three forms** built as **Netlify Forms**
  (`data-netlify`, honeypot, hidden `form-name`), online-signable (typed signature +
  date). **Now built on the real originals** in `reference/Harmony_Forms_Printable.pdf`
  (Kate's print-ready base), with Cathy's "Form updates" edits applied on top:
  - **Registration** keeps every original section (Student info incl. School/Grade,
    Programs, Parent/Guardian, **Emergency Contact**, **Photo/Media Consent**, **"How did
    you hear about us?"**, Signature + confirmation statement) and applies Cathy's edits:
    two-column class list (choir/harmonica/STOMP out; Vocal Pro + arts classes + "Other"
    in), the added questions (experience, allergies, learning disabilities, concerns),
    the parent volunteer question, an optional **Additional Parent/Guardian** block, the
    exact **privacy-consent** checkbox, and a **Date signed** field.
  - **Anti-Bullying Pledge** — original 6-bullet pledge verbatim; per Cathy the optional
    "Parent/guardian acknowledgment" block is removed. *(Interpretation: removed the whole
    optional parent block, not just its label line — confirm with Cathy.)*
  - **Pay It Forward** — original bullets with Cathy's edits: opening reworded to
    "Because someone took the time to teach me…", the community-service line added at the
    top, the original 2nd point removed, and the "How I Plan to Pay It Forward" write-in
    removed. *(Also softened the intro's "learn music" → "learn music and the arts" so it
    fits all classes — confirm with Cathy.)*
- **How to Help** (`/how-to-help`) — Zeffy donate block (embed placeholder), volunteer
  sign-up form (Netlify), Sponsor a Programme, Sponsor an Event.
- **About** (`/about`) — mission written; Beginning / Board / Sponsors structured with
  clear "pending Cathy" markers; working **contact form** (Netlify).
- **Events** (`/events`) — Fright Night event card linking to the microsite.

**Still to wire up (needs input):** real photos/logos, board names + founding story, the
Zeffy form link, per-class sponsors, confirmed schedules, and the final Pledge / Pay It
Forward wording. Netlify Forms need the site connected to Netlify to actually deliver.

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

## Sitemap / navigation — anchor model (keeps page count down)

Cathy's menu implied ~13 pages. To keep the build within the quoted scope, related
sub-pages are **combined into a single page with anchor sections**. Each dropdown item
is a jump-link to a section of its parent page; clicking it from anywhere navigates to
that page and smooth-scrolls to (and briefly highlights) the section. This gives Cathy
the full menu she wants over ~5 pages instead of 13.

- **Home** (`/`) — rotating hero, mission line, quick links, sponsor strip.
- **About Us** (`/about`) — one page, sections:
  `#beginning` The Beginning · `#mission` Mission · `#board` Our Board ·
  `#sponsors` Our Sponsors · `#contact` Contact (with contact form)
- **Programs** (`/programs`) — one page, sections:
  `#current` Current Classes (each with sponsor + a "Register" button if not full) ·
  `#past` Classes We've Offered · `#calendar` Calendar of Programs
- **How to Help** (`/how-to-help`) — one page, sections in this order:
  `#donate` Donate (top) · `#volunteer` Volunteer · `#sponsor-programme` Sponsor a
  Programme · `#sponsor-event` Sponsor an Event
- **Events** (`/events`) — list of events/fundraisers on one page.
- **Fright Night** — links out to the standalone Fright Night microsite.
- **Registration** (`/register`) — holds the three forms; reached via the "Register"
  buttons on Programs.

**Contact:** lives at the bottom of the About page (`#contact`, fillable form) **and** the
contact details appear in the footer of every page, with a "Contact us" link that jumps
to that section.

A sitewide **Donate** button (header + footer) links to `/how-to-help#donate`.

Nav mechanics: `html { scroll-behavior: smooth }`, `scroll-margin-top` on section targets
so the sticky header doesn't cover them, and a brief `:target` highlight on arrival.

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
- **Vocal Pro** — "Our Vocal lessons are focused on building healthy technique,
  improving breath control, posture/body awareness, performance quality and applying
  those skills to specific songs."

---

## Forms (three)

All signable online (no printing required); print-ready PDF versions also provided.
Each submission → emailed to Cathy **and** appended to one Google Sheet **and**
optionally saved to a Google Drive folder. Paper forms can be added to the same sheet.

> Kate created `Harmony_Forms_Printable.pdf` (emailed to Cathy Aug 18) — the print-ready
> versions. Use it as the base layout; apply Cathy's edits below on top of it.

### 1. Registration — Cathy's requested edits (from her "Form updates" email)

- Longer answer lines/fields (email, address, etc.).
- **Remove** classes: choir, harmonica, STOMP.
- **Add** classes: Vocal Pro, cooking/baking, sewing, drawing, watercolour painting,
  games drop-in program, and an **"Other ____"** write-in.
- Lay the class list out in **two columns** so it isn't too long.
- **Add these questions:**
  - Please list any musical instrument or related experience and education.
  - Does your student have any allergies that program staff should know about?
  - Are you aware of any learning disabilities that we need to be aware of?
  - Please state any concerns you might have that Harmony may assist with (e.g. bullying,
    social/peer pressures, etc.).
  - As a parent/guardian would you like to volunteer with Harmony?
  - **Privacy consent checkbox:** "By checking this box, you read, agreed to and
    understand our privacy policy, in accordance with The Personal Information Protection
    and Electronic Documents Act and agree to be contacted by email and/or phone for the
    purpose of which information has been provided."
- **Add** an "Additional Parent/Guardian information (optional)" section — same questions
  as the primary parent/guardian info.
- **Add** a "Date Signed" field.
- **Photo / Media release** (added Sept 11, at Cathy's request after testing — was *not*
  in her original form-updates list): a short statement plus Yes/No permission to use
  photos/video of the child in Harmony's materials, website, and social media. Add this to
  the website registration form too, to match.

### 2. Anti-Bullying Pledge — Cathy's requested edits

- **Remove** the line "Parent/guardian acknowledgement (optional):".

### 3. Pay It Forward agreement — Cathy's requested edits

- Reword the opening so it isn't music-specific (classes vary). She suggested:
  "Because someone took the time to teach me…" (replacing "Because someone helped make my
  music possible…").
- **Remove** the current second point; **add to the top of the list:** "For every hour I
  receive in Harmony I will give back 1 hour of community service."
- **Remove** the part asking them how they plan to pay it forward.

---

## Donations — Zeffy

Sitewide Donate button → Zeffy. Zero platform fees, automatic CRA-compliant receipts.
Cathy has signed up and enabled the **"in honour of"** option; she still needs to link
Harmony's bank account. Embed/test the button once she shares the form link.

---

## Sponsors (footer, site-wide)

Logos supplied by Cathy (Aug 26 "Website sponsors" email) and now **live** on the site —
in the footer of every page and in About → Our Sponsors. Files live in
`public/img/sponsors/`:
- Optimist International — `optimist-international.jpg`
- Jackpot Time — `jackpot-time.jpg`
- UNIFOR Local 914 — `unifor.jpg`

**These are phone photos, used as placeholders.** They're full-resolution camera JPEGs
(up to 3759 px, ~580 KB total) shown on white tiles so the black-background Jackpot Time
image reads on the navy footer. **Action for Cathy:** ask each organization for an
official press-ready logo. What to request from them:
- **Format:** vector **SVG** or **EPS** ideal; otherwise a high-res **PNG with a
  transparent background** (not a photo/screenshot).
- **Background:** transparent preferred. If not, note whether it's a light- or
  dark-background version — we may need both for the navy footer.
- **Size:** at least **600 px** on the longest side (bigger is fine for vectors).
- **Colour:** the standard full-colour logo; a white/reversed version too if they have one.
- **Usage:** confirm Harmony has permission to display the logo as a sponsor on its website.
Then drop the new files into `public/img/sponsors/` and update the paths above.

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
- **Email:** the final (revised Aug 18) proposal scope includes **one** business email
  address — `admin@harmony4youth.ca` — on Google Workspace (~$8.40 CAD/mo, billed directly
  to Harmony). More addresses (e.g. info@, cathy@, registration@) can be added at the same
  per-address rate if Harmony wants them.
- **Old, locked-out assets:** `harmonyforyouth.ca` / `admin@harmonyforyouth.ca`. If
  ever recovered, set up email forwarding + a 301 redirect to the new site.

---

## Open items / still needed from Cathy

- [ ] Zeffy donation form link (once bank account is linked).
- [ ] Board member names, roles, and the "The Beginning" founding story.
- [ ] **Official sponsor logos** — Cathy to request press-ready files from Optimist
      International, Jackpot Time, and UNIFOR Local 914 (specs in the Sponsors section
      above). Phone-photo placeholders are live in the meantime.
- [ ] **Class pricing wording** — confirm how to describe cost on the site. Harmony's
      materials say classes are "free or at low cost" and the charity profile says "no
      financial fees" with free services for those in financial need. Which should the
      site say: **classes are free**, **free thanks to donors/sponsors**, or
      **free/low-cost, need-based**? (The site currently states no price.)
- [ ] (Optional) Screenshot(s) of the Big Sisters site for design reference — the live
      site can't be reached from this environment (egress blocked).
- [x] Proposal confirmed: Essentials, $2,147 (one phase).
- [x] Scope of Events/Our Board: lean versions in-scope (see Scope note).
- [x] Form fields extracted from `Harmony_Forms_Printable.pdf` + Cathy's edits captured.
- [x] Full Vocal Pro class description — received (see Programs).
- [x] Domain confirmed: harmony4youth.ca.
- [x] Persistent bold Donate button (frozen in the sticky header).

---

## Handover (at launch)

- Deploy to Harmony's own hosting + domain; set up Google Workspace email.
- Record Loom training videos so Cathy can manage the site independently.
- Two rounds of revisions included. Collect balance on completion.
