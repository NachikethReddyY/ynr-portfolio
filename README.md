# Nachiketh Reddy

A Singapore-based developer portfolio built with React, TanStack Router and Vite. The interactive Mac uses two canvas layers for the pixel art and the high-resolution screen.

## Local development

Use Node.js 22.12 or newer and npm.

```sh
npm ci
npm run dev
```

Run `npm run build` for a production build and `npm run preview` to serve it locally.

## Interactions

- Click the Mac to replay the takeover with sound. Ten exchanges rotate through a shuffled set of stills and voice clips. Automatic loops are silent and stop when the Mac leaves the viewport. Reduced motion disables the glitch.
- Select the header portrait to open the Apple Park photograph.
- Press Command+K or Ctrl+K to search pages, articles and links.
- Explore all five pages and open an article to unlock the crown.

## Project structure

- [Routes](src/main.jsx) and [navigation](src/Navigation.jsx)
- [Mac drawing](computer.js) and [takeover sequence](src/takeover.js)
- [Work](src/Work.jsx), [background](src/About.jsx), [AI lab](src/AI.jsx) and [articles](src/articles/index.jsx)
- [Vercel routing](vercel.json) for direct links to client-side routes

Typography uses Geist, Geist Mono and Geist Pixel Square. The Mac’s voice was synthesized with meSpeak. The T3 Code scene uses the [official production icon](https://github.com/pingdotgg/t3code/blob/main/assets/prod/t3-black-web-icon-512x512.png).
