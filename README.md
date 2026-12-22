# EventHub

A small, simple and user-friendly Angular app to browse events, filter them by
category, view event details, and mark your favourites.

## Features

- **Event list** — browse all events as cards with photo, category, date, place and price
- **Category filter** — filter events by *Atelier*, *conférences*, *rencontres*, *cours* or *compétitions*
- **Favourites** — mark/unmark events with the ♥ button; favourited events are highlighted
- **Event details** — full information (photo, description, date, place, category, price) per event
- **About page** — a short presentation of EventHub
- **Responsive design** — adapted for phones, tablets and desktop (see below)

## Screenshots

Desktop — event list:

![EventHub desktop — event list](docs/screenshots/desktop-events.png)

Phone — event list (390px):

![EventHub phone — event list](docs/screenshots/phone-events.png)

## Tech stack

- Angular 21 (standalone components, signals, new control flow)
- TypeScript
- Tailwind CSS v4 (via PostCSS)

## Getting started

### Prerequisites

- Node.js 20+ and npm

### Install & run

```bash
npm install
npm start
```

Then open <http://localhost:4200/> in your browser (the app redirects `/` to `/event`).

> **Windows / PowerShell:** if `npm` is blocked by the execution policy, use `npm.cmd` instead (e.g. `npm.cmd run start`).

### Build

```bash
npm run build
```

Build artifacts are generated in the `dist/` directory.

### Test

```bash
npm test
```

## Routes

| Path        | Page                                                             |
| ----------- | ---------------------------------------------------------------- |
| `/event`    | Event list with category filter and favourites                   |
| `/event/:id`| Event details (photo, description, date, place, category, price) |
| `/about`    | About / presentation page                                      |
| `**`        | 404 “Page introuvable”                                           |

## Responsive design

- **Phone (≤ 600 px):** single-column cards, stacked header, full-width filter
  and buttons (≥ 48 px touch targets)
- **Tablet (601–900 px):** two-column card grid
- **Desktop (> 900 px):** multi-column grid, centred layout max-width 1120 px

## Project structure

```
src/
  app/
    header/          sticky navigation bar (Événements / À propos)
    event-list/      event data, category filter, favourites state
    event-card/      single event card (details link + favourite toggle)
    event-details/   detail page for one event
    presentation/    about page
    not-found/       404 page
    app.routes.ts    route definitions
  styles.css         global styles
public/
  assets/            event photos (typescript, javascript, angular, react, vue, svelte)
```

## Notes

- Event data is currently hard-coded in `event-list.ts` / `event-details.ts`
  (no backend). Event photos live in `public/assets/` and are served from
  `/assets/...`.
- Free events (price `0`) are displayed as “Gratuit”.

## Additional resources

- [Angular documentation](https://angular.dev/)
- [Angular CLI](https://angular.dev/tools/cli)
