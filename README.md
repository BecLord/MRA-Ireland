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
- CSS3
- Static images

## Getting started

No build tools or dependencies are required.

1. Clone or download the repository.
2. Open `home.html` in a web browser.

For local development, you can also serve the repository with a static server:

```powershell
python -m http.server 8000
```

Then visit `http://localhost:8000/home.html`.
