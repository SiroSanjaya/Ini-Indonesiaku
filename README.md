# Ini-Indonesiaku

A React web application for discovering Indonesian destinations, travel experiences, local events, accommodation, articles, and small businesses (UMKM).

The project was created as a travel and culture web experience and organizes its public pages around destination discovery and local recommendations.

## Main sections

| Route | Description |
| --- | --- |
| `/` | Home page |
| `/destinasi/:id` | Destination detail |
| `/Event` | Local events |
| `/Staycation` | Accommodation and staycation discovery |
| `/UMKM` | Local small-business listings |
| `/destinasiS/:id` | UMKM detail |
| `/PageArticle` | Travel and culture articles |

## Technology

- React 18
- React Router 6
- React Bootstrap and Bootstrap 5
- Font Awesome icons
- Create React App (`react-scripts`)

## Run locally

### Requirements

- Node.js
- npm

### Install dependencies

```bash
npm install
```

### Start the development server

```bash
npm start
```

The application runs at [http://localhost:3000](http://localhost:3000).

### Build for production

```bash
npm run build
```

### Run tests

```bash
npm test -- --watchAll=false
```

## Project structure

```text
src/
├── components/   # Shared navigation, cards, layout, and content components
├── pages/        # Home, destinations, events, staycation, UMKM, and article pages
├── data/         # Application data modules
├── images/       # Image assets
├── styles/       # Page and component styles
└── App.js        # Route configuration
```

## Notes

- Install dependencies locally; `node_modules` is not committed.
- Add new routes in `src/App.js` and keep reusable UI in `src/components/`.
- Confirm all destination and business content before using the application as a live travel directory.
