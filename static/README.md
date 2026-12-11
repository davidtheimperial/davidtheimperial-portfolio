# Static version

A dependency-free HTML/CSS/JS rewrite of the portfolio. It mirrors the Next.js
version in `app/` and `components/`, split into four real webpages that share
one stylesheet and one script.

## Pages

| File | Contents |
| --- | --- |
| `index.html` | Home — hero, marquee, and links to the other pages |
| `about.html` | Bio, facts, and salvation testimony |
| `work.html` | Selected projects |
| `contact.html` | Email, copy button, and socials |

Each page has its own `<title>` and meta description, and the nav marks the
current page with `aria-current="page"`.

## Preview

Open any `.html` file directly in a browser, or serve the folder:

```bash
npx serve static
```

Then open the URL it prints (usually `http://localhost:3000`) and start at
`index.html`.

## Shared files

- `styles.css` — copied from `app/globals.css`, plus a few static-only rules at the end
- `script.js` — vanilla JS for the theme toggle, scroll progress, scroll reveals,
  mobile menu, magnetic button, tilt cards, copy-email button, live Yangon clock,
  and footer year
- `portrait.png`, `icon.svg` — copied assets

To change content, edit the relevant `.html` file (the Next.js version still
reads from `lib/data.ts`). To change styling or behavior for every page, edit
`styles.css` or `script.js`.
