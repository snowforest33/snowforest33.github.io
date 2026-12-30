# Personal website

A personal site in English and Russian with light and dark themes.
Plain HTML, CSS and JavaScript: no frameworks and nothing to build.

## Files

| File | What it holds |
| --- | --- |
| `index.html` | All the text and the page structure |
| `404.html` | The "page not found" page. Its menu is a copy of the one in `index.html` |
| `preview.png` | The picture shown when the link is shared |
| `styles.css` | Colors, fonts, layout |
| `kanji.css` | The Japanese character beside each section |
| `script.js` | Language and theme buttons |
| `fonts/` | The Inter font and its license |

## Change some text

1. Open `index.html`.
2. Find the sentence. English is marked `lang="en"`, Russian `lang="ru"`.
3. Change both, then save.

## Add a project

In `index.html`, find `To add a project`. Replace the two "will appear here"
lines with this list, then add one `<li>` for each project:

```html
<ol class="entries">
  <li>
    <p class="label">2026</p>
    <p><span lang="en">Name and one sentence</span><span lang="ru">Название и одно предложение</span></p>
  </li>
</ol>
```

## Add the resume

1. Put your file next to `index.html` and name it `resume.pdf`.
   This repository is public, so leave out anything private.
2. In `index.html`, find `RESUME BUTTON`.
3. Replace that comment and the whole `<div class="unavailable">` block with:

```html
<a class="button" href="resume.pdf" download>
  <span lang="en">Download resume</span>
  <span lang="ru">Скачать резюме</span>
</a>
```

## After changing styles or scripts

Browsers keep old copies of `styles.css`, `kanji.css` and `script.js`. After you
change one, raise the number after it (`?v=3` to `?v=4`) in `index.html` and
`404.html`.

## Look at it on your computer

Double-click `index.html`. It opens in your browser.

## Publish

GitHub Pages serves the `main` branch. After a change is pushed, the site at
https://snowforest33.github.io/ updates within a few minutes.
