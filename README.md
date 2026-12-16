# Portfolio site - Mohammed Adel Elghandour

Static portfolio. Plain HTML, CSS and a little JavaScript. No build step, no dependencies, no framework.

## Files

All site files are in this folder's root, with no subfolders:

- `index.html`: the page, Arabic by default, with an English toggle in the header
- `style.css`: styling
- `app.js`: language toggle, video players and small scroll-reveal animations
- `fonts.css` and the `.woff2` files: self-hosted IBM Plex Sans Arabic and Instrument Serif fonts
- the `.jpg` files: poster stills used for the work
- `favicon.svg`: site icon

## Uploading

Upload every file in this folder together. Keep `index.html` and all of the other files at the same root level; do not put them into separate folders. The site uses these filenames directly.

For GitHub Pages, put all files at the repository root, then go to Settings -> Pages -> Source: "Deploy from a branch", Branch: `main`, Folder: `/ (root)`. Save. The site appears at `https://<your-username>.github.io/<repo-name>/` after deployment.

## How it works

- **Language**: Arabic is the default (`<html lang="ar" dir="rtl">`). The Arabic / English pill in the header switches language in place and remembers the choice in the browser. Text uses `data-ar` and `data-en` attributes.
- **Videos are not hosted here.** Each poster is a button. Clicking it loads a Google Drive preview for that file. Under each work there is also a plain "watch on Drive" link as a fallback.
- Drive embeds need an internet connection, and the Drive files need to stay shared as "anyone with the link can view". If videos move, change the `data-drive` attribute on the player button and the `href` of the watch link.
- Poster stills were taken from the videos themselves, so they match the work.

## Editing

- Text: open `index.html`, find the text, change both the `data-ar` and `data-en` attributes and the visible text between the tags.
- Colours and spacing: the `:root` block at the top of `style.css`.
- To add a work, copy one `<article class="piece ...">` block and change its poster, title, description, facts and Drive id.

## Notes

- No analytics, no cookies, no external scripts. Fonts are served from this folder.
- Verified in Chrome at 390px wide.
