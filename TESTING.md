# Local test evidence

14 December 2026 · Chromium 131.0.6778.0 · local files · reduced motion enabled.
Automated checks used Playwright. These results cover the staged portfolio before the focus fix. They do not establish public availability.

| Check | Expected | Observed | Result |
| --- | --- | --- | --- |
| Open stages 02–10 at 320, 390, 768, 1024 and 1366 CSS px | No horizontal page scroll | Document width stayed within each viewport | Pass |
| Check internal anchor targets at each stage | Each fragment resolves | All target IDs found | Pass |
| Search for hospital and reset | One matching card | One match and reset control usable | Pass |
| Open Campus Connect and use Next and Escape | Controls respond | Operations completed without JavaScript exceptions | Pass |
| Open CV, zoom, close and download | Original PDF | Downloaded bytes matched supplied resume.pdf | Pass |
| Type hello & test in contact box | Encoded mail draft | Link contained hello%20%26%20test | Pass |
| Change theme, reload, press / | Light mode retained and search focused | Both checks passed | Pass |
| Mobile menu at 390 × 720 | Menu closes when focus leaves navigation | Theme control received focus but Menu stayed expanded | Fail |

## Reproduce the keyboard issue

Open the menu at 390 px, focus the final Contact link and press Tab once. Focus moves to the theme button. The expanded menu still covers the hero. The expected state is aria-expanded=false.

![Before the keyboard fix](evidence/menu-before.png)

## Improvement and retest

Added a focusin listener that closes the menu when focus moves outside both the menu toggle and the navigation links. Repeated the 390 × 720 test on the corrected local build. The theme button retained focus, aria-expanded changed to false and the page became visible. Pass.

![After the keyboard fix](evidence/menu-after.png)

The corrected build also passed the same five viewport width checks, anchor checks, project search, gallery controls, PDF comparison, draft encoding and theme checks.

## Credential update — 17 December 2026

Automated with Playwright in Chromium 131.0.6778.0 over local HTTP, reduced motion enabled. Viewports were 320, 390, 768, 1024 and 1366 CSS pixels wide by 900 high.

| Action | Expected | Observation |
| --- | --- | --- |
| Load the page and check all fragment links | Width fits and target IDs exist | Passed at all five widths |
| Select Aquinas in Education, open diploma and zoom | Viewer opens and enlarged state activates | Passed |
| Close with Escape and reopen from Learning | Default zoom is restored | Zoom in was available again |
| Download the diploma | Bytes match the uploaded original | Matched at all five widths |
| Open the Python viewer after Aquinas | Its zoom control works independently | Enlarged state activated |
| Search for hospital, reset and use Next in each gallery | One matching card and usable gallery controls | Passed without uncaught JavaScript errors |

The portrait diploma uses its own aspect ratio so the landscape certificate styling does not stretch it. Each viewer resets its own zoom when closed. These are local checks. Hosting and external links must be verified on the published site.

[Desktop diploma card](evidence/aquinas-card.png) · [Mobile viewer](evidence/diploma-view.png)
