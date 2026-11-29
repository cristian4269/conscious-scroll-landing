# Conscious Scroll: landing page

A concept landing page for **Conscious Scroll**, an app concept for more intentional social-media breaks. It is a Team S project for HEC Montréal, course 11000A (Entrepreneurship & Innovation), assignment A6.

## Status

- **Version 2** is live at https://conscious-scroll-team-s.sproutingfjord.chatgpt.site/ (hosted on ChatGPT Sites).
- **Version 3 (draft)** is in this repository: a static redesign intended for GitHub Pages. It is not published until the team approves it.

## What this is

Conscious Scroll is a concept in development. There is no app to download, and the features and plans shown on the page are proposals. The page collects no personal information.

## How it is built

Plain HTML, CSS and JavaScript. There is no framework and no build step. The typeface, Plus Jakarta Sans (SIL Open Font License 1.1), is self-hosted in `fonts/` with its licence, so the page makes no third-party requests.

- `index.html` is the home page and `experience.html` holds the demo, proposed plans and questions.
- `css/styles.css` holds the styles. The look follows the original page (warm white, deep green, Georgia headlines, thin lines), and the design checks were informed by the MIT-licensed [UI/UX Pro Max](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) skill, used as a guide only. No code was copied from it.
- `js/app.js` runs the session demo and the plan dialog. Nothing is sent or stored.
- `js/config.js` holds one setting, `feedbackFormUrl`. While it is empty, the page says it cannot send answers anywhere. To turn the feedback button on, add the link to an anonymous `https` form, and make sure the text next to the button in `experience.html` stays true for that form.

Version history is in `CHANGELOG.md`.

To preview locally, run `python -m http.server 8080` in this folder and open http://127.0.0.1:8080/ in a browser.

## Guideline followed

The page follows the course's A6 Landing Page Instructions. It aims to show:

- who the offering is for, the problem it addresses, what it is, the value it offers, and how it works;
- a visible call to action whose purpose is clear;
- credible content, with no invented statistics, testimonials or quotations;
- a clear layout that stays readable on a phone;
- accessible text, colour contrast and link labels.

## License

No license is specified. All rights reserved.
