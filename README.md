# Portfolio

My personal developer portfolio, designed as a terminal window: sections are "commands" like `cat about.md` and `ls -la projects/`, with a blinking cursor and a scanline effect.

Built with plain HTML, CSS and JavaScript. No frameworks or build step.

## Sections

- **Home:** terminal-style intro (`whoami`, primary stack, availability status)
- **About:** background and what I like to build
- **Projects:** GradeBook, an F1 platform, a smart to-do app and a clutter tool
- **Skills:** rendered as `skills.json`
- **Experience and contact**

## Tech

HTML5, CSS3 (custom properties, animations), vanilla JavaScript

## Run locally

```bash
git clone https://github.com/Sugandh04/Portfolio.git
cd Portfolio
```

Open `index.html` in a browser. To serve it instead: `npx serve` or `python -m http.server`.

## Structure

```
index.html   Page content and sections
style.css    Terminal theme and layout
main.js      Active nav link and blinking cursor
```
