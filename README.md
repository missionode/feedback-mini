# PulseFeedback – Mini Feedback & Reviews App

Stack: HTML + CSS + Vanilla JS. Tailwind via CDN. All headings/text like brand, tagline, contact are loaded from assets/content.json.

## Pages
- index.html – Owner dashboard (averages, counts, tag distribution, recent low ratings)
- form.html – QR-friendly customer feedback form
- list.html – Filterable feedback table with import/export
- preferences.html – Export, Import, Auto-save to OPFS, Forget backup file
- help.html – How-to and FAQs

## Data
- Stored in localStorage under key fb:data
- Export/Import JSON
- Optional Auto-save to an OPFS file (Chromium). Disable/forget in Preferences.

## Branding
- Place your SVGs in assets/logoipsum-395.svg and assets/logoipsum-396.svg
- Colors set via assets/content.json theme

## Run
Open index.html in a browser. For file APIs, prefer Chromium.
