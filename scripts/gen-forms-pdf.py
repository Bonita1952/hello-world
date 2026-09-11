#!/usr/bin/env python3
"""
Generate ONE combined fillable PDF (AcroForm) for Harmony for Youth's three forms:
Registration, Anti-Bullying Pledge, Pay It Forward — reflecting Cathy's latest edits.

Real form-field widgets (named text fields + checkboxes) are placed at exact
coordinates so Jotform's Smart PDF Forms import maps them directly — no guessing.

Output: forms/Harmony_Forms_Fillable.pdf   (+ prints a field inventory)
Run:    python3 scripts/gen-forms-pdf.py
"""
import os
import pymupdf

# ---- page + layout metrics (top-left origin, y grows downward) -------------
W, H = 612, 792            # US Letter
L, R = 54, 558             # left / right content bounds
TOP, BOTTOM = 54, 748
CW = R - L                 # content width

NAVY = (0.106, 0.165, 0.290)
MUST = (0.784, 0.561, 0.086)
GREY = (0.45, 0.45, 0.45)
LGREY = (0.75, 0.75, 0.75)
FIELD_FILL = (0.985, 0.975, 0.945)
BLACK = (0, 0, 0)

FONT = "helv"
BOLD = "hebo"

fields = []  # inventory for the handoff sheet


def S(text):
    """Sanitize smart punctuation the base-14 fonts don't carry to plain glyphs."""
    return (text.replace("—", " - ").replace("–", "-")
                .replace("“", '"').replace("”", '"')
                .replace("‘", "'").replace("’", "'")
                .replace("•", "-"))


class FormDoc:
    def __init__(self):
        self.doc = pymupdf.open()
        self.page = None
        self.y = 0
        self.new_page()

    def new_page(self):
        self.page = self.doc.new_page(width=W, height=H)
        self.y = TOP

    def space(self, h):
        if self.y + h > BOTTOM:
            self.new_page()

    def wrap(self, text, width, font=FONT, fs=10):
        words, lines, cur = text.split(), [], ""
        for wd in words:
            trial = wd if not cur else cur + " " + wd
            if pymupdf.get_text_length(trial, fontname=font, fontsize=fs) <= width:
                cur = trial
            else:
                if cur:
                    lines.append(cur)
                cur = wd
        if cur:
            lines.append(cur)
        return lines or [""]

    def para(self, text, fs=10, font=FONT, color=BLACK, gap=5, indent=0, lh=1.4):
        width = CW - indent
        for line in self.wrap(S(text), width, font, fs):
            self.space(fs * lh)
            self.page.insert_text((L + indent, self.y + fs), line,
                                  fontname=font, fontsize=fs, color=color)
            self.y += fs * lh
        self.y += gap

    def rule(self, color=MUST, w=1.4, gap_before=2, gap_after=8):
        self.y += gap_before
        self.space(2)
        self.page.draw_line((L, self.y), (R, self.y), color=color, width=w)
        self.y += gap_after

    def form_title(self, title, subtitle=None):
        self.space(40)
        self.page.insert_text((L, self.y + 20), title, fontname=BOLD, fontsize=18, color=NAVY)
        self.y += 26
        if subtitle:
            self.para(subtitle, fs=9.5, color=GREY, gap=4)
        self.rule()

    def section(self, text):
        self.y += 6
        self.space(20)
        self.page.insert_text((L, self.y + 12), text, fontname=BOLD, fontsize=12, color=NAVY)
        self.y += 18
        self.page.draw_line((L, self.y), (R, self.y), color=LGREY, width=0.6)
        self.y += 8

    # ---- widgets ----------------------------------------------------------
    def _text_widget(self, x0, y0, x1, y1, name, multiline=False, fs=11):
        w = pymupdf.Widget()
        w.field_name = name
        w.field_type = pymupdf.PDF_WIDGET_TYPE_TEXT
        w.rect = pymupdf.Rect(x0, y0, x1, y1)
        w.text_fontsize = fs
        w.text_color = BLACK
        w.fill_color = FIELD_FILL
        w.border_color = GREY
        w.border_width = 0.8
        if multiline:
            w.field_flags = pymupdf.PDF_TX_FIELD_IS_MULTILINE
        self.page.add_widget(w)
        fields.append((name, "multiline text" if multiline else "text"))

    def _check_widget(self, x0, y0, x1, y1, name):
        w = pymupdf.Widget()
        w.field_name = name
        w.field_type = pymupdf.PDF_WIDGET_TYPE_CHECKBOX
        w.rect = pymupdf.Rect(x0, y0, x1, y1)
        w.fill_color = (1, 1, 1)
        w.border_color = GREY
        w.border_width = 0.9
        w.field_value = False
        self.page.add_widget(w)
        fields.append((name, "checkbox"))

    def field_inline(self, label, name, req=False, box_h=20, gap=9):
        lbl = label + (" *" if req else "")
        self.space(max(box_h, 16) + 2)
        lw = pymupdf.get_text_length(lbl, fontname=FONT, fontsize=10)
        # stack if the label is wide
        if lw > CW * 0.5:
            self.page.insert_text((L, self.y + 10), lbl, fontname=FONT, fontsize=10, color=BLACK)
            self.y += 15
            self.space(box_h)
            self._text_widget(L, self.y, R, self.y + box_h, name)
            self.y += box_h + gap
        else:
            baseline = self.y + 14
            self.page.insert_text((L, baseline), lbl, fontname=FONT, fontsize=10, color=BLACK)
            fx0 = L + lw + 10
            self._text_widget(fx0, self.y + 1, R, self.y + 1 + box_h, name)
            self.y += box_h + gap

    def field_question(self, label, name, box_h=44, gap=10):
        lines = self.wrap(S(label), CW, FONT, 10)
        need = len(lines) * 10 * 1.4 + 3 + box_h + gap
        self.space(need)  # keep label + box together on one page
        for line in lines:
            self.page.insert_text((L, self.y + 10), line, fontname=FONT, fontsize=10, color=BLACK)
            self.y += 10 * 1.4
        self.y += 3
        self._text_widget(L, self.y, R, self.y + box_h, name, multiline=True)
        self.y += box_h + gap

    def two_fields(self, a_label, a_name, b_label, b_name, box_h=20, gap=9, req_a=False, req_b=False):
        """Two short fields on one row (e.g. Date / Age)."""
        self.space(box_h + 4)
        half = (CW - 24) / 2
        for i, (label, name, req, x) in enumerate([
            (a_label, a_name, req_a, L),
            (b_label, b_name, req_b, L + half + 24),
        ]):
            lbl = label + (" *" if req else "")
            lw = pymupdf.get_text_length(lbl, fontname=FONT, fontsize=10)
            self.page.insert_text((x, self.y + 14), lbl, fontname=FONT, fontsize=10, color=BLACK)
            self._text_widget(x + lw + 8, self.y + 1, x + half, self.y + 1 + box_h, name)
        self.y += box_h + gap

    def checkbox_grid(self, items, cols=2, row_h=22, size=12):
        colw = CW / cols
        rows = (len(items) + cols - 1) // cols
        for r in range(rows):
            self.space(row_h)
            for c in range(cols):
                idx = r * cols + c
                if idx >= len(items):
                    continue
                label, name = items[idx]
                x = L + c * colw
                cy = self.y
                self._check_widget(x, cy, x + size, cy + size, name)
                self.page.insert_text((x + size + 7, cy + size - 2), label,
                                      fontname=FONT, fontsize=10, color=BLACK)
            self.y += row_h

    def checkbox_with_field(self, label, name_cb, field_label, name_tx, size=12, box_h=18, gap=9):
        self.space(box_h + 4)
        cy = self.y
        self._check_widget(L, cy, L + size, cy + size, name_cb)
        self.page.insert_text((L + size + 7, cy + size - 2), label, fontname=FONT, fontsize=10, color=BLACK)
        fl_w = pymupdf.get_text_length(label + "   " + field_label, fontname=FONT, fontsize=10)
        tx0 = L + size + 7 + pymupdf.get_text_length(label + "   ", fontname=FONT, fontsize=10) \
              + pymupdf.get_text_length(field_label + " ", fontname=FONT, fontsize=10)
        self.page.insert_text((L + size + 7 + pymupdf.get_text_length(label + "   ", fontname=FONT, fontsize=10),
                               cy + size - 2), field_label, fontname=FONT, fontsize=10, color=BLACK)
        self._text_widget(tx0, cy, R, cy + box_h, name_tx)
        self.y += box_h + gap

    def yes_no(self, label, name_yes, name_no, size=12, gap=10):
        self.para(label, fs=10, gap=3)
        self.space(size + 6)
        cy = self.y
        self._check_widget(L, cy, L + size, cy + size, name_yes)
        self.page.insert_text((L + size + 7, cy + size - 2), "Yes", fontname=FONT, fontsize=10, color=BLACK)
        x2 = L + size + 7 + pymupdf.get_text_length("Yes", fontname=FONT, fontsize=10) + 24
        self._check_widget(x2, cy, x2 + size, cy + size, name_no)
        self.page.insert_text((x2 + size + 7, cy + size - 2), "No", fontname=FONT, fontsize=10, color=BLACK)
        self.y += size + gap

    def consent(self, statement, name_cb, size=13):
        lines = self.wrap(statement, CW - size - 12, FONT, 9.5)
        need = max(size + 4, len(lines) * 13 + 4)
        self.space(need)
        cy = self.y
        self._check_widget(L, cy, L + size, cy + size, name_cb)
        ty = cy
        for line in lines:
            self.page.insert_text((L + size + 10, ty + 10), line, fontname=FONT, fontsize=9.5, color=BLACK)
            ty += 13
        self.y += need + 6

    def bullets(self, items, fs=10, gap_line=2):
        for it in items:
            lines = self.wrap(S(it), CW - 16, FONT, fs)
            for i, line in enumerate(lines):
                self.space(fs * 1.4)
                if i == 0:
                    self.page.draw_circle((L + 6, self.y + fs * 0.55), 1.8, color=MUST, fill=MUST)
                self.page.insert_text((L + 16, self.y + fs), line, fontname=FONT, fontsize=fs, color=BLACK)
                self.y += fs * 1.4
            self.y += gap_line
        self.y += 4


d = FormDoc()

# =================== COVER NOTE ===================
d.page.insert_text((L, d.y + 20), "Harmony for Youth", fontname=BOLD, fontsize=20, color=NAVY)
d.y += 28
d.page.insert_text((L, d.y + 12), "Registration Package — please complete all three forms below.",
                   fontname=FONT, fontsize=11, color=GREY)
d.y += 22
d.rule()

# =================== FORM 1: REGISTRATION ===================
d.form_title("1 · Student Registration Form",
             "Please complete one form per student. Fields marked * are required.")

d.section("Student Information")
d.field_inline("Student full name", "Reg - Student full name", req=True)
d.two_fields("Date of birth", "Reg - Date of birth", "Age", "Reg - Age", req_a=True)
d.two_fields("School (optional)", "Reg - School", "Grade", "Reg - Grade")

d.section("Program(s) Registering For  *  (check all that apply)")
d.checkbox_grid([
    ("Ukulele", "Reg - Program - Ukulele"),
    ("Guitar", "Reg - Program - Guitar"),
    ("Keyboarding", "Reg - Program - Keyboarding"),
    ("Vocal Pro", "Reg - Program - Vocal Pro"),
    ("Cooking / Baking", "Reg - Program - Cooking or Baking"),
    ("Sewing", "Reg - Program - Sewing"),
    ("Drawing", "Reg - Program - Drawing"),
    ("Watercolour Painting", "Reg - Program - Watercolour Painting"),
    ("Games Drop-in Program", "Reg - Program - Games Drop-in"),
], cols=2)
d.checkbox_with_field("Other:", "Reg - Program - Other", "please specify", "Reg - Program - Other (specify)")

d.section("Parent / Guardian Information")
d.field_inline("Parent / guardian name", "Reg - Parent 1 - Name", req=True)
d.field_inline("Relationship to student", "Reg - Parent 1 - Relationship")
d.two_fields("Phone", "Reg - Parent 1 - Phone", "Email", "Reg - Parent 1 - Email", req_a=True, req_b=True)
d.field_inline("Home address", "Reg - Parent 1 - Home address")

d.section("About the Student")
d.field_question("Please list any musical instrument or related experience and education.",
                 "Reg - Musical experience and education")
d.field_question("Does your student have any allergies that program staff should know about?",
                 "Reg - Allergies")
d.field_question("Are you aware of any learning disabilities that we need to be aware of?",
                 "Reg - Learning disabilities")
d.field_question("Please state any concerns you might have that Harmony may assist with "
                 "(for example, bullying, social / peer pressures, etc.).",
                 "Reg - Concerns")
d.yes_no("As a parent / guardian, would you like to volunteer with Harmony?",
         "Reg - Parent volunteer interest - Yes", "Reg - Parent volunteer interest - No")

d.section("Additional Parent / Guardian Information (optional)")
d.field_inline("Parent / guardian name", "Reg - Parent 2 - Name")
d.field_inline("Relationship to student", "Reg - Parent 2 - Relationship")
d.two_fields("Phone", "Reg - Parent 2 - Phone", "Email", "Reg - Parent 2 - Email")
d.field_inline("Home address", "Reg - Parent 2 - Home address")

d.section("Emergency Contact")
d.two_fields("Name", "Reg - Emergency contact - Name", "Phone", "Reg - Emergency contact - Phone",
             req_a=True, req_b=True)

d.section("Photo / Media Release")
d.para("From time to time Harmony for Youth takes photos and video at classes and events, which "
       "may be used in Harmony's promotional materials, website, and social media. Please choose one:",
       fs=10, gap=6)
d.checkbox_grid([
    ("Yes - I give permission for Harmony to use photos/video of my child.", "Reg - Photo consent - Yes"),
    ("No - I do not give permission.", "Reg - Photo consent - No"),
], cols=1, row_h=22)

d.section("Consent & Signature")
d.consent("By checking this box, you have read, agreed to, and understand our privacy policy, in "
          "accordance with The Personal Information Protection and Electronic Documents Act, and agree "
          "to be contacted by email and/or phone for the purpose for which information has been provided.",
          "Reg - Privacy consent")
d.two_fields("Parent / guardian signature", "Reg - Signature", "Date signed", "Reg - Date signed",
             req_a=True, req_b=True, box_h=22)

# =================== FORM 2: ANTI-BULLYING PLEDGE ===================
d.new_page()
d.form_title("2 · Anti-Bullying Pledge")
d.para("At Harmony for Youth, everyone deserves to feel safe, welcome, and respected. "
       "By signing this pledge, I promise to help make that true.", fs=10.5, gap=8)
d.section("My Promise")
d.bullets([
    "I will treat everyone with kindness and respect — in person and online.",
    "I will not bully, tease, or leave others out on purpose.",
    "I will include others and welcome new friends.",
    "I will speak up in a kind way if I see someone being treated unfairly.",
    "I will tell a teacher, volunteer, or trusted adult if I see bullying.",
    "I will help make Harmony for Youth a safe and happy place for everyone.",
])
d.section("Signed by")
d.two_fields("Student name", "Pledge - Student name", "Date", "Pledge - Date", req_a=True, req_b=True)
d.field_inline("Student signature", "Pledge - Student signature", req=True, box_h=24)

# =================== FORM 3: PAY IT FORWARD ===================
d.new_page()
d.form_title("3 · Pay It Forward Agreement")
d.para("Harmony for Youth gives kids the chance to learn — often free or at low cost — thanks to the "
       "kindness of donors, sponsors, and volunteers. “Pay It Forward” means passing that "
       "kindness on to someone else.", fs=10.5, gap=8)
d.section("My Pay It Forward Promise")
d.para("Because someone took the time to teach me, I promise to “pay it forward” by doing "
       "something kind for others. I will:", fs=10.5, gap=6)
d.bullets([
    "For every hour I receive in Harmony, I will give back 1 hour of community service.",
    "Use what I learn to bring joy to others (for example, performing, helping, or sharing).",
    "Encourage and support other students at Harmony for Youth.",
    "Remember that a small act of kindness can make a big difference.",
])
d.section("Signed by")
d.two_fields("Student name", "PIF - Student name", "Date", "PIF - Date", req_a=True, req_b=True)
d.field_inline("Student signature", "PIF - Student signature", req=True, box_h=24)
d.two_fields("Parent / guardian name", "PIF - Parent name", "Date", "PIF - Parent date")
d.field_inline("Parent / guardian signature", "PIF - Parent signature", box_h=24)

# ---- save -----------------------------------------------------------------
out_dir = os.path.join(os.path.dirname(__file__), "..", "forms")
os.makedirs(out_dir, exist_ok=True)
out = os.path.abspath(os.path.join(out_dir, "Harmony_Forms_Fillable.pdf"))
d.doc.set_metadata({"title": "Harmony for Youth — Registration Package (Fillable)",
                    "author": "Harmony for Youth"})
d.doc.save(out, deflate=True, garbage=4)
print("Saved", out, "| pages:", d.doc.page_count, "| fields:", len(fields))
for n, t in fields:
    print(f"  [{t}] {n}")
