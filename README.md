# CS601 Term Project - Oussama Hamani

## Live Deployment

- **Frontend (production):** <https://cs-602-termproject.netlify.app/>
- **Backend API (production):** <https://601-production.up.railway.app/api/scores>

A personal portfolio I built with React and Vite. I'm a software engineer at Philips and a master's student at Boston University. The ten pages share my background, work, projects, skills, interests, and a 10-Second Challenge game.

## How to Run

1. Open a terminal in this folder with Node.js 22.12 or newer.
2. Run `npm install`.
3. Run `npm run dev` and open the local URL shown in the terminal.
4. Use the navigation links or Home cards to explore the pages.

The game connects to my hosted backend on Railway, so you do not need to run a separate server locally.

## Files

- `src/main.jsx` - starts React and BrowserRouter
- `src/App.jsx` - header, footer, routes, and page titles
- `src/pages/` - Home, About Me, Experience, Projects, Skills, Playground, Contact, Channels, Gallery, and Star Wars
- `src/index.css` and `src/App.css` - responsive page styles
- `public/` - photos, SVG icons, and my downloadable résumé
- `backend/` - Express and MongoDB leaderboard API
- `public/_redirects` - Netlify rule that serves `index.html` for every page URL, so refreshing or opening a direct link works
- `vite.config.js` - Vite setup
- `vercel.json` - page routing if the site is hosted on Vercel instead
- `dist/` - production build created by `npm run build`

## How It Works

1. React Router connects the ten pages. Home links to the other nine pages.
2. When the URL changes, `App.jsx` updates `document.title` so each browser tab shows the current page name.
3. Arrays and `map()` display my projects, favorite channels, and gallery images.
4. Contact validates the fields and opens a Gmail draft in a new tab, including the visitor's name, email address, and message. Gmail may require sign-in. They send the message themselves.
5. CSS Grid and Flexbox adjust the layout for desktop and mobile screens.
6. If JavaScript is turned off, `index.html` still shows a short introduction with links to my résumé, email, GitHub, and LinkedIn.

Images use local paths such as `/images/gallery/chefchaouen.jpg` and are resized so pages load quickly.

## Deployment

The frontend is hosted on Netlify with `npm run build` as the build command and `dist` as the publish folder. Because React Router handles page URLs in the browser, `public/_redirects` tells Netlify to serve `index.html` for every path. Without it, refreshing a page such as `/projects` shows Netlify's "Page not found" error.

The backend in `backend/` is hosted separately on Railway and connects to MongoDB Atlas.

## Game and Backend

Click Start, estimate ten seconds while the timer stays hidden, then click Stop. The game shows how early or late you were. Enter a nickname to submit your attempt; the leaderboard shows the ten closest times. I used TypeScript and `performance.now()` to measure each attempt.

I used [Railway](https://railway.com/) because it provides an easy way to deploy projects. My Express backend handles requests to load and save scores through `/api/scores`. It rounds each submitted time to three decimal places and calculates each time's difference from ten seconds.

The game uses Fetch to call `https://601-production.up.railway.app/api/scores` directly. My Railway backend allows browser requests from any origin with CORS.

I chose MongoDB, a NoSQL database, because each game attempt fits into a simple score document. I used Mongoose to connect to MongoDB and define the nickname, elapsed time, time difference, and submission date fields.

## Credits

- Personal content, résumé, travel photo, and game: my own work
- Profile photo and project screenshots: [my portfolio](https://oussamahamani.vercel.app/)
- Cosmic Terror cover: [my project repository](https://github.com/Oussamahamani/cosmic-terror/blob/main/pictures/start.jpg)
- Project setup and routing: [Vite](https://vite.dev/) and [React Router](https://reactrouter.com/7.18.7/start/declarative/routing)
- Game and contact references: [MDN performance.now()](https://developer.mozilla.org/en-US/docs/Web/API/Performance/now), [email links](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/a#linking_to_an_email_address), [Express](https://expressjs.com/en/starter/hello-world/), and [Mongoose](https://mongoosejs.com/docs/connections.html)
- Page routing: [Netlify redirects and rewrites](https://docs.netlify.com/routing/redirects/rewrites-proxies/#history-pushstate-and-single-page-apps) and [Vercel rewrites](https://vercel.com/docs/routing/rewrites)
- Cross-origin requests: [MDN CORS](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/CORS)
- SVG icons and favicon: [Lucide repository](https://github.com/lucide-icons/lucide/tree/main/icons), with strokes changed to blue. The [license](https://github.com/lucide-icons/lucide/blob/main/LICENSE) is included in `public/icons/LICENSE`.
- Box shadow: <https://box-shadow.art/generator/>
- Background gradient: <https://cssgradient.io/>
- Channel descriptions: [Fireship](https://www.youtube.com/@Fireship), [Net Ninja](https://www.youtube.com/@NetNinja), [Hussein Nasser](https://www.youtube.com/@hnasr), [Coding with Lewis](https://www.youtube.com/@CodingWithLewis), [Ben Awad](https://www.youtube.com/@bawad), and [The Coding Gopher](https://www.youtube.com/@TheCodingGopher)

## Photo Sources

Morocco gallery photos are from Visit Morocco, the Moroccan National Tourism Office's website:

- [Chefchaouen](https://www.visitmorocco.com/en/travel/chefchaouen)
- [Marrakech](https://www.visitmorocco.com/en/travel/marrakech)
- [Essaouira](https://www.visitmorocco.com/en/travel/essaouira-mogador)
- [Ouarzazate region](https://www.visitmorocco.com/en/travel/ouarzazate-zagora-tinghir-hollywood-africa)
- [Merzouga](https://www.visitmorocco.com/en/travel/errachidia-midelt-merzouga)
- [Fez](https://www.visitmorocco.com/en/travel/fez)

Star Wars images are from StarWars.com / Lucasfilm:

- [Darth Vader](https://www.starwars.com/databank/darth-vader)
- [R2-D2](https://www.starwars.com/databank/r2-d2)
- [C-3PO](https://www.starwars.com/databank/c-3po)
- [BB-8](https://www.starwars.com/databank/bb-8)
- [Millennium Falcon](https://www.starwars.com/databank/millennium-falcon)
- [Stormtroopers](https://www.starwars.com/databank/stormtroopers)
