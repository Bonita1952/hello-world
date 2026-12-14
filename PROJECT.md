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

**Still to wire up (needs input):** real photos, official sponsor logo files, board
names, the Zeffy form link, per-class sponsors, and the final Pledge / Pay It Forward
wording. Netlify Forms need the site connected to Netlify to actually deliver.

---

## Update — Sept 25 content + AODA pass (built Oct 19, 2026)

Cathy sent a batch of content on Sept 25 and asked for an accessibility pass. All of the
following is now **built and live in the repo** (for the Sept 30 / meeting preview):

**Accessibility (AODA / WCAG 2.0 AA)** — Cathy's board found the text hard to read and
asked for it "bigger and darker."
- Base font size bumped site-wide to ~18px (`html { font-size: 112.5% }`; ~17px on small
  phones) in `BaseLayout.astro`.
- All low-contrast muted text (`text-navy/45–60`) darkened to `text-navy/70`, which clears
  the 4.5:1 AA ratio on the cream ground (verified ~5.2:1). Lighter tints no longer used
  for body copy.
- Added a visible keyboard **focus ring** (`:focus-visible`) and a **"Skip to content"**
  link for screen-reader / keyboard users.

**Founding story** (`/about#beginning`) — now written from Cathy's own words. Founder
**Joanne Klauke-LaBelle**; a teen who came to talk was asked to wait, never returned, and
died by suicide; Joanne vowed never to turn anyone away and created Harmony so every youth
would have a place to belong. Handled with dignity. *Cathy is sourcing a photo to go with
it.*

**Logo on the homepage** (Cathy's request to "see our logo when you first get on the
site") — a placeholder **logo mark** (`public/img/logo-mark.svg`) now sits in the header on
every page **and** front-and-centre at the top of the homepage. **Still need Harmony's
official logo file** to swap in.

**Confirmed recognitions** (Cathy approved posting these) — shown as badges on the Home and
About pages: **Programs always free · 2026 OBAA Nominee · Chamber of Commerce Member**.
Pay-It-Forward reword ("Because someone took the time to teach me…") also confirmed.

**Class schedules + two new programs** — all confirmed (see Programs below): Ukulele Mon,
Guitar Tue, Keyboarding Wed, Vocal Pro Thu, plus **Games Night** (Mon drop-in) and the
**Cooking Program** (Sep 24–Oct 22, currently **full**).

**Fright Night** — real details now on `/fright-night` and `/events` (see below).

**Photos Cathy emailed (Sept 25) — NOT yet usable.** Three emails carry images: "Picture"
(1 jpeg), "Pictures" (a thread of ~20 jpegs), and "Fright Night" (a ChatGPT-generated
flyer PNG from Adrian D'Angela). The Gmail connector only returns attachment **metadata**,
not the image bytes, and the files are too large to inline — so I **cannot see the actual
photos** to judge quality/content or place them. Filenames are Outlook-sanitised
(`pro-XXXX.jpeg`) and give no hint. **Action:** Kate to drop the photos into the chat or
save them to Drive so they can be assessed and added; the round "story" images on the
homepage remain placeholders until then.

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

**Currently offered (schedules confirmed by Cathy, Sept 25):**
- **Ukulele** — Monday nights 6:30–7:30pm *(open)*
- **Guitar** — Tuesday nights 6:00–8:00pm *(open)*
- **Keyboarding** — Wednesday nights 4:30–7:00pm *(open)*
- **Vocal Pro** — Thursday nights 6:00–7:00pm *(open)*
- **Games Night** — Monday nights 6:30–8:30pm, **drop-in** (register once, then any
  Monday); board games, puzzles, cards, chess. Runs through the school year.
- **Cooking Program** — Sep 24 – Oct 22 (5 weeks), **currently FULL**. Cook step-by-step
  with an instructor; leave with printed recipe cards; knife skills + heat basics.

**Classes We've Offered (not running right now):** sewing, drawing, watercolour
painting, baking.
**Dropped** (were in older materials): choir, harmonica, STOMP.

Class descriptions (verbatim source — Cathy's Sept 25 "Classes" + "Vocal Pro" emails):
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
- Optimist International — `optimist-international.png`
- Jackpot Time — `jackpot-time.png`
- UNIFOR Local 914 — `unifor.png`

> **DECISION (Oct 20, 2026):** Cathy is **not** sourcing press-ready logo files — the
> current images stay on the site as-is. The request-specs below are kept for reference only.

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
*(Currently built as a themed page on the main site, `/fright-night`; can be split to its
own domain at launch.)*

**Details confirmed by Cathy (Sept 25):**
- **When:** every weekend in October — Fri & Sat 7–10pm, Sun 6–9pm.
- **Where:** UNIFOR Building, 900 Devine Street, Sarnia.
- **Admission:** $15 (all proceeds support Harmony).
- A flyer (ChatGPT-generated, from Adrian D'Angela) was emailed; not yet added to the page
  because the image bytes aren't retrievable via the Gmail connector (see photo note above).

---

## Domain & email — DECISION LOCKED (Oct 28, 2026)

> **Status update (Dec 13, 2026):** the site is **live on `harmonyforyouth.ca`** (Netlify,
> auto-deploys from `main`); the CMS editor is at `https://harmonyforyouth.ca/admin/`.
> `admin@harmonyforyouth.ca` is **retired** — the mailbox was deprovisioned and hard-bounces —
> so every contact link now uses **`harmony4youthsarnia@gmail.com`** (editable in the CMS under
> Contact details). The notes below are the original Oct 28 plan, kept for history.

**The live site is the original `harmonyforyouth.ca`, hosted directly on that domain.**
Not the "4" version.

- **Website domain:** `harmonyforyouth.ca` (registered; expiry **Apr 30, 2027**), held by
  **Sean** (Sean | BeeFound, `sean@beefound.ca`) via **InterNetX / DomainRobot**. **Sean has
  agreed (Oct 28) to unlock it and transfer it.** Harmony pulls it into a Harmony-owned
  account, then **hosts the new site on it.** Transfer steps given to Kate; two draft emails
  in Kate's Gmail.
- **`harmony4youth.ca` — NOT used.** Harmony actually *owns* it (plus a Fright Night domain)
  at **CanSpace Solutions**, registered by the late Paul Woolley, paid ~5 years. We are
  **keeping/parking it but NOT hosting on it** — the site goes on `harmonyforyouth.ca`.
- **Email:** keep **`admin@harmonyforyouth.ca`** (the original), but move it **off the
  current host (InterNetX/BeeFound) onto Google**. All contact links on the site now use it.
  - Set up **Google Workspace** for `harmonyforyouth.ca` → apply for **Google for
    Nonprofits** (charity = Workspace likely **free**).
  - **Port all mail + contacts** from **`harmony4youthsarnia@gmail.com`** (the inbox Cathy
    has used for months; parents + form submissions go there) into `admin@harmonyforyouth.ca`.
  - **Keep `harmony4youthsarnia@gmail.com` running** for parents/forms.
  - ⚠️ Depends on the domain transfer first (need DNS/MX control). The old
    `harmonyforyouth.ca` email went down ~June 2026.
- **Dropped:** the proposed new `admin@harmony4youth.ca` + Google Workspace on the "4" name.
- **Targets:** build is **done**; go-live follows the domain transfer (hosting meeting was
  **Oct 28**).

---

## Open items / still needed from Cathy

**Still open:**
- [ ] **Domain ownership** — the site is live on `harmonyforyouth.ca`; confirm the domain
      registration itself was moved out of Sean's (BeeFound/InterNetX) account into a
      Harmony-owned account. Expiry **Apr 30, 2027**.
- [ ] **Zeffy donation link** — on hold until the charity paperwork clears (new year). The
      Donate section uses Interac e-Transfer to `harmony4youthsarnia@gmail.com` meanwhile.
- [ ] **Official Harmony logo file** — placeholder logo mark is live in the header + on the
      homepage; swap in the real file when Cathy sends it.
- [ ] **Email migration** — *(Oct 28 plan; confirm it's still wanted)* set up Google Workspace
      for `admin@harmonyforyouth.ca` and port mail from `harmony4youthsarnia@gmail.com`. Until
      then the site uses the Gmail address everywhere.

**Decided / done:**
- [x] **Site live on `harmonyforyouth.ca`** (confirmed Dec 13, 2026).
- [x] **Domain = `harmonyforyouth.ca`**, hosted on it; `harmony4youth.ca` (CanSpace) parked,
      not used; email = `admin@harmonyforyouth.ca` on Google (Oct 28).
- [x] **Board** — reordered Paul · Bonita · Jeremy · Olivia · Glenn · Cathy, with photos.
- [x] **Founder photo** — Joanne Klauke-LaBelle added to the About founding story.
- [x] **Optimist logo** — official clean version swapped in (footer + About sponsors).
- [x] **Sponsor logos** — Cathy decided NOT to source press-ready files for the others; keep
      the current images as-is.
- [x] **Class pricing** — programs are free (confirmed by Cathy); shown site-wide.
- [x] **Board** — names, roles, and photos in (`/about#board`); Groot for Glenn per Cathy;
      face/name matches confirmed by Kate.
- [x] **Facebook link** added to the footer (facebook.com/harmonyforyouth).
- [x] **Real photos** — Cathy's photos received (via chat) and placed on Home / About /
      Programs; Fright Night flyer added.
- [x] **Class symbols** — Style A icon badges on every class card.
- [x] Proposal confirmed: Essentials, $2,147 (one phase).
- [x] Scope of Events/Our Board: lean versions in-scope (see Scope note).
- [x] Form fields extracted from `Harmony_Forms_Printable.pdf` + Cathy's edits captured.
- [x] Full Vocal Pro class description — received (see Programs).
- [x] Persistent bold Donate button (frozen in the sticky header).
- [x] **AODA pass** — axe-core WCAG 2.0 AA audit: 56 → 0 violations (Oct 19–20).
- [x] **Founding story** written from Cathy's words (`/about#beginning`).
- [x] **Class schedules** confirmed + built; Games Night & Cooking (full) added.
- [x] **Fright Night** real details + poster built (`/fright-night`, `/events`).
- [x] **Recognitions** approved + shown: free · 2026 OBAA nominee · Chamber member.

---

## Handover (at launch)

- Deploy to Harmony's own hosting + domain; set up Google Workspace email.
- Record Loom training videos so Cathy can manage the site independently.
- Two rounds of revisions included. Collect balance on completion.

---

## Content editing — Sveltia CMS (added Dec 13, 2026)

Cathy edits content at **`/admin/`** (Sveltia CMS, GitHub backend). Every save is a commit
to `main` → Netlify redeploys in ~1–2 min.

- **Classes** → `src/content/classes/*.yml` (Astro data collection, schema in
  `src/content/config.ts`; blank icon → `/img/icons/default.svg`; `order` sets display order).
- **Fright Night** → `src/data/fright-night.json` (poster + event details).
- **Contact details** → `src/data/settings.json` (address/phone/email used site-wide via
  `src/lib/site.js`).
- **Uploads** → `public/img/uploads/`.
- **Auth:** Netlify's built-in GitHub OAuth provider (GitHub OAuth App → Netlify Access &
  security → OAuth). *Not* Netlify Identity/Git Gateway. Only GitHub accounts with
  write access to `Bonita1952/hello-world` can sign in/save.
