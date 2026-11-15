# CSS Text Spotlight Animation

[![Live Demo](https://img.shields.io/badge/Live%20Demo-GitHub%20Pages-blue?style=for-the-badge&logo=github)](https://mrchandrayee.github.io/css-text-spotlight-animation/)
[![HTML](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)](https://developer.mozilla.org) [![CSS](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)](https://developer.mozilla.org) [![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org)
[![License: MIT](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)](./LICENSE)

A responsive, interactive recreation of the uploaded 10-second screen recording.

## What is shown in the video
- Title: `CSS Text Spotlight Animation`
- Dark bordered preview panel with the word `SPOTLIGHT`
- A circular moving light reveals the white text while the rest remains dark
- Code panel with orange border
- Visible CSS uses `.spotlight-text::after`, `radial-gradient()`, `--spotlight-size`, `--mouse-x`, and `--mouse-y`

## CSS transcribed from the visible code panel

```css
.spotlight-text::after {
  content: 'SPOTLIGHT';
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  color: var(--reveal-text);
  -webkit-mask-image: radial-gradient(
    circle var(--spotlight-size) at var(--mouse-x) var(--mouse-y),
    rgba(0,0,0,1) 30%,
    rgba(0,0,0,0) 100%
  );
  mask-image: radial-gradient(
    circle var(--spotlight-size) at var(--mouse-x) var(--mouse-y),
    rgba(0,0,0,1) 30%,
    rgba(0,0,0,0) 100%
  );
}
```

## Project files
- `index.html` — page structure, text stage, code panel and controls
- `style.css` — dark styling, text layers, radial-gradient mask and responsive layout
- `script.js` — pointer tracking, auto spotlight sweep, size slider, reset and copy CSS
- `README.md` — extracted snippet and run instructions

## Run locally
1. Extract the ZIP.
2. Open the folder in VS Code.
3. Open `index.html` in a browser or use Live Server.
4. Move your mouse over the preview text, or touch/drag on a touchscreen.
5. Adjust spotlight size, pause/resume automatic movement, or copy the CSS.

No npm packages or build tools are required.

## Source fidelity
The CSS pseudo-element and radial-gradient mask declarations above are transcribed from the visible code panel. Supporting HTML and JavaScript are reconstructed to make the spotlight interactive and runnable; this is not the original source repository.

## 👨‍💻 Author

**mrchandrayee** · [GitHub](https://github.com/mrchandrayee)

## 📄 License

[MIT License](./LICENSE)
