# SPDX-License-Identifier: GPL-3.0-or-later
# Copyright 2026 miculpionier (https://miculpionier.ro)
"""Make the editable LibreOffice documents (.odt) of the quiz's system card.

Run this after any change to js/quiz-card.js:

    pip install odfpy
    python3 tools/system-card-odt.py

The script reads js/quiz-card.js with Node.js and writes one OpenDocument
text file for every PDF that tools/system-card-pdfs.py makes, with the same
names and the same content: A4, 20 mm margins, 11 pt body text, real
headings, lists and tables, so the text can be corrected and extended in
LibreOffice Writer. The files go to data/system-card/.
"""
import json
import pathlib
import re
import subprocess

from odf.opendocument import OpenDocumentText
from odf.style import (
    FontFace,
    ListLevelLabelAlignment,
    ListLevelProperties,
    PageLayout,
    PageLayoutProperties,
    MasterPage,
    ParagraphProperties,
    Style,
    TableCellProperties,
    TableColumnProperties,
    TableProperties,
    TextProperties,
)
from odf.table import Table, TableCell, TableColumn, TableRow
from odf.text import H, List, ListItem, ListLevelStyleBullet, ListLevelStyleNumber, ListStyle, P, Placeholder, Span
from odf import dc, meta

SITE = pathlib.Path(__file__).resolve().parent.parent
OUT = SITE / "data" / "system-card"
GREEN = "#1b6b3a"
GREY = "#444444"
SOFT = "#e6f2ea"
FONT = "Noto Sans"

# language and country for spelling and hyphenation; the English text uses
# US spelling, the site's convention
LOCALE = {
    "bg": ("bg", "BG"), "bs": ("bs", "BA"), "cs": ("cs", "CZ"), "da": ("da", "DK"),
    "de": ("de", "DE"), "el": ("el", "GR"), "en": ("en", "US"), "es": ("es", "ES"),
    "et": ("et", "EE"), "fi": ("fi", "FI"), "fr": ("fr", "FR"), "hr": ("hr", "HR"),
    "hu": ("hu", "HU"), "it": ("it", "IT"), "lt": ("lt", "LT"), "lv": ("lv", "LV"),
    "nb": ("nb", "NO"), "nl": ("nl", "NL"), "pl": ("pl", "PL"), "pt": ("pt", "PT"),
    "ro": ("ro", "RO"), "sk": ("sk", "SK"), "sl": ("sl", "SI"), "sr": ("sr", "RS"),
    "sv": ("sv", "SE"),
}


def card_data():
    script = "global.window={};require(process.argv[1]);console.log(JSON.stringify(window.LM_QUIZ_CARD))"
    out = subprocess.check_output(["node", "-e", script, str(SITE / "js" / "quiz-card.js")])
    return json.loads(out)


def text_props(code, **kw):
    lang, country = LOCALE[code]
    extra = {"script": "Latn"} if code == "sr" else {}
    return TextProperties(
        fontname=FONT, language=lang, country=country,
        languageasian="none", countryasian="none", languagecomplex="none", countrycomplex="none",
        **extra, **kw)


class Doc:
    def __init__(self, code, title):
        self.code = code
        d = self.d = OpenDocumentText()
        d.fontfacedecls.addElement(FontFace(name=FONT, fontfamily=FONT, fontfamilygeneric="swiss", fontpitch="variable"))
        d.meta.addElement(dc.Title(text=title))
        d.meta.addElement(dc.Language(text=LOCALE[code][0] + "-" + LOCALE[code][1]))
        d.meta.addElement(meta.Generator(text="tools/system-card-odt.py"))

        layout = PageLayout(name="A4")
        layout.addElement(PageLayoutProperties(
            pagewidth="21cm", pageheight="29.7cm", printorientation="portrait",
            margintop="2cm", marginbottom="2cm", marginleft="2cm", marginright="2cm"))
        d.automaticstyles.addElement(layout)
        d.masterstyles.addElement(MasterPage(name="Standard", pagelayoutname=layout))

        default = Style(name="Standard", family="paragraph")
        default.addElement(text_props(code, fontsize="11pt"))
        default.addElement(ParagraphProperties(margintop="0cm", marginbottom="0.2cm", lineheight="135%"))
        d.styles.addElement(default)

        self.s = {"Standard": default}

        def para(name, display, size="11pt", bold=False, color=None, top="0cm", bottom="0.2cm", heading=None, **pp):
            st = Style(name=name, displayname=display, family="paragraph", parentstylename="Standard")
            if heading:
                st.setAttribute("defaultoutlinelevel", str(heading))
                st.setAttribute("nextstylename", "Standard")
            tp = {"fontsize": size}
            if bold:
                tp["fontweight"] = "bold"
            if color:
                tp["color"] = color
            st.addElement(text_props(code, **tp))
            st.addElement(ParagraphProperties(margintop=top, marginbottom=bottom, **pp))
            d.styles.addElement(st)
            self.s[name] = st
            return st

        para("Kicker", "Kicker", size="9pt", bold=True, color=GREEN, bottom="0.15cm")
        self.s["Kicker"].getElementsByType(TextProperties)[0].setAttribute("letterspacing", "0.04cm")
        para("Kicker_20_page", "Kicker, new page", size="9pt", bold=True, color=GREEN, bottom="0.15cm", breakbefore="page")
        para("Title", "Title", size="20pt", bold=True, top="0.1cm", bottom="0.25cm", heading=1, keepwithnext="always")
        para("Heading_20_2", "Heading 2", size="13pt", bold=True, color=GREEN, top="0.5cm", bottom="0.15cm", heading=2, keepwithnext="always")
        para("Heading_20_3", "Heading 3", size="11pt", bold=True, top="0.25cm", bottom="0.05cm", heading=3, keepwithnext="always")
        para("Lead", "Lead", bottom="0.3cm", borderbottom="0.5pt solid #999999", paddingbottom="0.25cm")
        para("List_20_Paragraph", "List Paragraph", bottom="0.12cm")
        para("Table_20_Contents", "Table Contents", bottom="0cm")
        para("Footer_20_note", "Footer note", size="9pt", color=GREY, top="0.5cm")
        hint = para("Hint", "Hint", color=GREY, bottom="0.2cm")
        hint.getElementsByType(TextProperties)[0].setAttribute("fontstyle", "italic")
        para("Local_20_slot", "Local slot", top="0.15cm", bottom="0.15cm")
        para("Editor_20_note", "Editor note", size="10pt", bottom="0.5cm", backgroundcolor="#fff3cd",
             border="0.5pt solid #b08900", padding="0.25cm")
        src = para("Source", "Source", size="10pt", bottom="0.08cm")
        src.getElementsByType(TextProperties)[0].setAttribute("language", "en")
        src.getElementsByType(TextProperties)[0].setAttribute("country", "US")

        strong = Style(name="Strong_20_Emphasis", displayname="Strong Emphasis", family="text")
        strong.addElement(TextProperties(fontweight="bold"))
        d.styles.addElement(strong)
        self.strong = strong

        self.numbered = self._list_style("Numbering_20_123", "Numbering 123", True)
        self.bullets = self._list_style("List_20_Bullet", "List Bullet", False)

        for name, width in [("Col_20_half", "8.5cm"), ("Col_20_wide", "9.35cm"), ("Col_20_narrow", "7.65cm")]:
            st = Style(name=name, family="table-column")
            st.addElement(TableColumnProperties(columnwidth=width))
            d.automaticstyles.addElement(st)
            self.s[name] = st
        st = Style(name="Tbl", family="table")
        st.addElement(TableProperties(width="17cm", align="margins", margintop="0.2cm", marginbottom="0.2cm"))
        d.automaticstyles.addElement(st)
        self.s["Tbl"] = st
        st = Style(name="Cell_20_soft", family="table-cell")
        st.addElement(TableCellProperties(backgroundcolor=SOFT, padding="0.15cm", border="2pt solid #ffffff"))
        d.automaticstyles.addElement(st)
        self.s["Cell_20_soft"] = st
        st = Style(name="Cell_20_rule", family="table-cell")
        st.addElement(TableCellProperties(padding="0.12cm", bordertop="0.5pt solid #999999", borderbottom="none", borderleft="none", borderright="none"))
        d.automaticstyles.addElement(st)
        self.s["Cell_20_rule"] = st

    def _list_style(self, name, display, numbered):
        ls = ListStyle(name=name, displayname=display)
        if numbered:
            lvl = ListLevelStyleNumber(level=1, numformat="1", numsuffix=".")
        else:
            lvl = ListLevelStyleBullet(level=1, bulletchar="•")
        props = ListLevelProperties(listlevelpositionandspacemode="label-alignment")
        props.addElement(ListLevelLabelAlignment(labelfollowedby="listtab", listtabstopposition="0.7cm", textindent="-0.5cm", marginleft="0.7cm"))
        lvl.addElement(props)
        ls.addElement(lvl)
        self.d.styles.addElement(ls)
        return ls

    def p(self, style, text="", bold=None):
        el = P(stylename=self.s[style])
        if bold:
            el.addElement(Span(stylename=self.strong, text=bold))
            el.addText(" " + text if text else "")
        else:
            el.addText(text)
        self.d.text.addElement(el)
        return el

    def h(self, level, text):
        style = {1: "Title", 2: "Heading_20_2", 3: "Heading_20_3"}[level]
        self.d.text.addElement(H(outlinelevel=level, stylename=self.s[style], text=text))

    def lst(self, items, numbered, style="List_20_Paragraph"):
        el = List(stylename=self.numbered if numbered else self.bullets)
        for item in items:
            li = ListItem()
            if isinstance(item, (list, tuple)):
                par = P(stylename=self.s[style])
                par.addElement(Span(stylename=self.strong, text=item[0]))
                par.addText(" " + item[1])
            else:
                par = P(stylename=self.s[style], text=item)
            li.addElement(par)
            el.addElement(li)
        self.d.text.addElement(el)

    def table(self, rows, cols, cell, bold_col=None):
        t = Table(name="Table" + str(len(self.d.text.getElementsByType(Table)) + 1), stylename=self.s["Tbl"])
        for c in cols:
            t.addElement(TableColumn(stylename=self.s[c]))
        for row in rows:
            tr = TableRow()
            for i, value in enumerate(row):
                tc = TableCell(stylename=self.s[cell], valuetype="string")
                par = P(stylename=self.s["Table_20_Contents"])
                if isinstance(value, (list, tuple)):
                    par.addElement(Span(stylename=self.strong, text=value[0]))
                    par.addText(" " + value[1])
                elif i == bold_col:
                    par.addElement(Span(stylename=self.strong, text=value))
                else:
                    par.addText(value)
                tc.addElement(par)
                tr.addElement(tc)
            t.addElement(tr)
        self.d.text.addElement(t)

    def slots(self, labels, hint):
        """Labels followed by placeholders: a click selects the placeholder
        and typing replaces it."""
        for label in labels:
            par = P(stylename=self.s["Local_20_slot"])
            par.addElement(Span(stylename=self.strong, text=label))
            par.addText(" ")
            par.addElement(Placeholder(placeholdertype="text", description=hint, text="<…>"))
            self.d.text.addElement(par)

    def save(self, path):
        self.d.save(str(path))


def build(card, L, recipient, plain):
    """The same content as cardHtml() and whyHtml() in js/quiz.js."""
    m = recipient
    p = bool(m and plain)
    doc = Doc(L["code"], L["title"])
    # a note to the editor, framed, that the editor deletes before use
    e = L["editNote"]
    note = doc.p("Editor_20_note", e["text"] + (" " + e["proposal"] if m else ""), bold=e["h"] + ".")
    doc.p("Kicker", (m["kicker"] if m else L["kicker"]).upper())
    doc.h(1, L["title"])
    doc.p("Lead", L["why"]["plainPurpose"] if p else L["purpose"])
    if not p:
        f = L["figures"]
        doc.table([[f[0], f[1]], [f[2], f[3]]], ["Col_20_half", "Col_20_half"], "Cell_20_soft")
    doc.h(2, L["principlesH"])
    doc.lst(L["principles"], True)
    doc.h(2, L["rightsH"])
    rights = [re.sub(r"\s*\([^()]*31[^()]*\)", "", r, count=1) if p else r for r in L["rights"]]
    doc.lst(rights, False)
    doc.h(2, L["needsH"])
    for name, needs in L["groups"]:
        doc.h(3, name + " (" + str(len(needs)) + ")")
        doc.p("Standard", "; ".join(needs))
    doc.h(2, L["lessonsH"])
    doc.table([[a, b] for a, b in L["lessons"]], ["Col_20_wide", "Col_20_narrow"], "Cell_20_rule", bold_col=1)
    foot = L["why"]["plainFooter"] if p else L["footer"]
    if L.get("note"):
        foot += " " + L["note"]
    if m:
        foot += " " + m["note"]
    doc.p("Footer_20_note", foot)
    if m:
        w = L["why"]
        doc.p("Kicker_20_page", m["kicker"].upper())
        doc.h(1, w["h"])
        doc.p("Lead", w["introPlain"] if p else w["introFiction"])
        doc.lst(w["points"], True)
        doc.h(2, w["localH"])
        doc.p("Hint", w["localHint"])
        colon = "\u00a0:" if L["code"] == "fr" else ":"
        doc.slots([x + colon for x in w["localSlots"]], w["localHint"])
        doc.h(2, w["risksH"])
        doc.lst(w["risks"], False)
        doc.h(2, w["nextH"])
        doc.p("Standard", w["next"])
        doc.h(2, w["sourcesH"])
        doc.lst(card["sources"], True, style="Source")
        doc.p("Footer_20_note", L["note"] + " " + m["note"])
    return doc


def main():
    OUT.mkdir(parents=True, exist_ok=True)
    card = card_data()
    for L in card["languages"]:
        variants = [("", None, False)]
        if L.get("ministry"):
            variants += [("-ministry", L["ministry"], False), ("-ministry-plain", L["ministry"], True)]
        if L.get("ministryGeneral"):
            g = L["ministryGeneral"]
            variants += [("-ministry-general", g, False), ("-ministry-general-plain", g, True)]
        for suffix, recipient, plain in variants:
            name = "system-card-" + L["code"] + suffix + ".odt"
            build(card, L, recipient, plain).save(OUT / name)
            print(name)


main()
