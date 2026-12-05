# SPDX-License-Identifier: GPL-3.0-or-later
# Copyright 2026 miculpionier (https://miculpionier.ro)
"""Make the PDFs of the system card that the quiz offers for download.

Run this after any change to js/quiz-card.js or to the card styles:

    pip install playwright
    playwright install chromium
    python3 tools/system-card-pdfs.py

The script opens data/quiz.html in Chromium, opens the system card, and for
each language presses the page's own "Print the card" button with printing
switched off, so the PDF uses the same layout as a print from the browser.
A language that names a ministry also gets a proposal addressed to it, with
a second page of reasons, once with the fiction named and once with it left
out ("-plain"). English gets these twice: to Ireland, and to no named country
("-general"). The pages are A4 with 20 mm margins and 11 pt body text.
The files go to data/system-card/. To use an installed browser, set CHROME
to its path, for example CHROME=/usr/bin/google-chrome.
"""
import asyncio
import json
import os
import pathlib
import subprocess

from playwright.async_api import async_playwright

SITE = pathlib.Path(__file__).resolve().parent.parent
OUT = SITE / "data" / "system-card"


def languages():
    script = "global.window={};require(process.argv[1]);console.log(JSON.stringify(window.LM_QUIZ_CARD.languages.map(function(l){return [l.code, !!l.ministry, !!l.ministryGeneral]})))"
    out = subprocess.check_output(["node", "-e", script, str(SITE / "js" / "quiz-card.js")])
    return json.loads(out)


async def main():
    OUT.mkdir(parents=True, exist_ok=True)
    async with async_playwright() as p:
        # CHROME may name another Chromium-based browser to use
        exe = os.environ.get("CHROME")
        browser = await (p.chromium.launch(executable_path=exe) if exe else p.chromium.launch())
        page = await browser.new_page(viewport={"width": 1280, "height": 900})
        await page.add_init_script("localStorage.setItem('lm-quiz-card','open');sessionStorage.removeItem('lm-currency')")
        await page.goto((SITE / "data" / "quiz.html").as_uri())
        await page.evaluate("window.print = function () {}")
        await page.click("[data-card]")
        for code, has_ministry, has_general in languages():
            await page.select_option("#quiz-lang", code)
            variants = [""]
            if has_ministry:
                variants += ["-ministry", "-ministry-plain"]
            if has_general:
                variants += ["-ministry-general", "-ministry-general-plain"]
            for variant in variants:
                if has_ministry:
                    await page.evaluate(
                        """v => {
                            const set = (id, on) => { const s = document.getElementById(id); if (s && s.checked !== on) { s.click(); } };
                            set('quiz-ministry', v !== '');
                            const r = document.querySelector('input[name="quiz-recipient"][value="' + (v.includes('-general') ? 'general' : 'country') + '"]');
                            if (r && !r.checked) { r.click(); }
                            set('quiz-plain', v.endsWith('-plain'));
                        }""",
                        variant,
                    )
                await page.click("[data-print-card]")
                await page.emulate_media(media="print")
                name = "system-card-" + code + variant + ".pdf"
                await page.pdf(path=str(OUT / name), format="A4", print_background=True, prefer_css_page_size=True)
                await page.emulate_media(media="screen")
                await page.evaluate("window.dispatchEvent(new Event('afterprint'))")
                print(name)
        await browser.close()


asyncio.run(main())
