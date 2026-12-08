# MRA Ireland

A responsive, static website for the Motorcycle Racing Association (Ireland) Ltd. It presents MRA's disciplines, race calendar, championships, clubs, competitor guidance and paddock news.

The project was created as part of a Client-Side Web Development module and has no build step or package dependencies.

## Features

- Responsive desktop, tablet and mobile layouts
- Shared header, navigation and footer across every page
- Event and news content loaded from local JSON files
- Searchable and filterable club directory
- Championship standings presented in expandable tables
- Accessible mobile navigation, Bootstrap tab controls and `<details>` panels
- Reduced-motion support and screen-reader-only labels

## Project structure

| Path | Purpose |
| --- | --- |
| `home.html` | Main landing page |
| `about.html` | MRA history, scope and organisation |
| `events.html` | Race calendar and event-day FAQ |
| `championships.html` | Championship tabs and standings |
| `competitors.html` | Entry path and competitor resource links |
| `clubs.html` | Searchable affiliated-club directory |
| `news.html` | News and announcement cards |
| `resources/` | Licences, rule book, grading, number plates, racing abroad and coaching |
| `styles.css` | Shared design system, component styles and responsive rules |
| `script.js` | jQuery interactions and JSON-backed content |
| `data/` | Editable event, club, news and standings data |
| `images/` | Website photos, logo and social icon sprite |

## Technologies

- HTML5
- Bootstrap 5.3 (loaded from the jsDelivr CDN) for the tabbed views, responsive map, responsive images, tables and screen-reader text
- CSS3, including custom properties, media queries, animations, filters and a CSS sprite
- JavaScript with jQuery 3.7.1
- JSON for editable website content

## Run locally

JSON is loaded with `$.getJSON`, so serve the project rather than opening HTML files with `file://`.

1. Clone or download the repository.
2. Open a terminal in the project root.
3. Start a static server:

```powershell
python -m http.server 8000
```

4. Visit [http://localhost:8000/home.html](http://localhost:8000/home.html).

If Python is unavailable, use VS Code Live Server or another static web server.

## Updating content

Edit the JSON files directly; the JavaScript recreates the corresponding page elements on load.

### `data/events.json`

Each event has `day`, `month`, `year`, `type`, `title`, `round`, `venue` and `club`. Event types are used by the event filter.

### `data/clubs.json`

Each club has `name`, `disciplines` and `link`. Disciplines become both club tags and search/filter options.

### `data/news.json`

Each story has `image`, `alt`, `tag`, `date`, `title`, `summary` and `link`. The home page can limit output by setting `data-limit` on `.news-grid`.

### `data/standings.json`

Standings are grouped by championship key: `adult`, `quad`, `youth`, `trials` and `irish`. Each series has `note`, `source` and `classes`; each class has `name` and `riders`. Rider records contain `position`, `number`, `rider` and `points`.

## Maintenance notes

- Shared navigation and footer markup is duplicated across HTML files; update matching sections together.
- Every page loads Bootstrap's CSS before `styles.css` (so site styles win) and `bootstrap.bundle.min.js` before `script.js`.
- Root pages link to `styles.css` and `script.js`. Pages inside `resources/` use `../styles.css` and `../script.js`.
- Keep HTML image paths and JSON image paths relative to the project root.
- `script.js` is expected to run after jQuery and Bootstrap and uses page elements with classes such as `.event-list`, `.club-list`, `.news-grid` and `.standings-list`.
- Comments in HTML, CSS and JavaScript mark major sections, dynamic content areas and data-driven behaviour.

## Browser support

Use a current browser for the best experience. The stylesheet includes a reduced-motion fallback and the interface is responsive to narrow screens.
