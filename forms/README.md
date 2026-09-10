# Harmony for Youth — Fillable Forms (temporary Jotform handoff)

**File:** `Harmony_Forms_Fillable.pdf` — one PDF containing all three forms
(Registration, Anti-Bullying Pledge, Pay It Forward) as a single package, with
**real fillable form fields** (named text boxes + checkboxes) already placed.
Regenerate with `python3 scripts/gen-forms-pdf.py`.

This is a **temporary measure** so parents can sign via a Jotform link until the
website hosts the forms itself.

## What Cathy does in Jotform

1. In Jotform, **Create Form → Import Form → Import a PDF** (Jotform's *Smart PDF
   Forms*). Upload `Harmony_Forms_Fillable.pdf`.
2. Jotform reads the existing fields directly — the text boxes and checkboxes are
   already defined and named, so it maps them without guessing where inputs go.
3. All three forms are in one PDF, so everything comes in as **one submission**.
4. Turn the three `... signature` fields into Jotform's **E-signature** widget so
   parents can actually sign on-screen (they're plain text placeholders in the PDF).
5. Set the submission email/notification so entries reach Cathy.

## Two judgment calls to confirm with Cathy

- **Anti-Bullying Pledge:** her note said "take out the line *Parent/guardian
  acknowledgement (optional)*." I removed that whole optional parent block, leaving
  the pledge as a student name + date + signature. If she wanted the parent
  signature kept, say so and it's a one-line change.
- **Signatures:** included as fillable text fields; convert to Jotform's e-signature
  widget (step 4) for real signing.

## Field inventory (46 fields)

**Registration** — Student full name, Date of birth, Age, School, Grade; Program
checkboxes (Ukulele, Guitar, Keyboarding, Vocal Pro, Cooking/Baking, Sewing,
Drawing, Watercolour Painting, Games Drop-in, Other + specify); Parent/Guardian 1
(Name, Relationship, Phone, Email, Home address); About the Student (Musical
experience, Allergies, Learning disabilities, Concerns); Parent volunteer interest
(Yes/No); Additional Parent/Guardian 2 (same fields, optional); Emergency Contact
(Name, Phone); Privacy consent checkbox; Signature; Date signed.

**Anti-Bullying Pledge** — Student name, Date, Student signature.

**Pay It Forward** — Student name, Date, Student signature, Parent/guardian name,
Parent date, Parent signature.

All field names are prefixed (`Reg - …`, `Pledge - …`, `PIF - …`) and unique, so
they stay organized in Jotform and in the submission export.
