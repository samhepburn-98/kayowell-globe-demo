# Kayowell Globe Demo

An interactive, auto-rotating 3D globe visualizing connections between cities around the world — animated great-circle arcs, connection-weighted city markers, and a pulsing ring on the busiest hub. Built as a client demo for **Kayowell**, inspired by the [GitHub homepage globe](https://github.blog/engineering/how-we-built-the-github-globe/).

![Rotating 3D globe with animated arcs connecting cities across continents](docs/demo.gif)

## Features

- **Animated connection arcs** — 70+ routes between nearly 50 cities, drawn as animated great-circle arcs
- **Distance-aware arc altitude** — each arc's height is derived from the haversine (great-circle) distance between its endpoints, so long-haul routes arc high over the globe while short hops stay low
- **Connection-weighted markers** — every city's dot is sized by how many routes touch it, making hubs stand out at a glance
- **Configurable hub highlight** — one city (London in this demo) gets a distinct color and a pulsing radar ring, driven by a single config entry
- **Hex-dot landmasses** — country borders from GeoJSON rendered as a hexagonal dot grid on the sphere
- **Auto-rotation with orbit controls** — the globe rotates slowly on its own and can be dragged; zoom and pan are locked to keep the composition stable

## Tech stack

- [Next.js 15](https://nextjs.org/) (App Router) + React 19, TypeScript strict mode
- [three.js](https://threejs.org/) + [three-globe](https://github.com/vasturiano/three-globe) for the globe itself
- [@react-three/fiber](https://github.com/pmndrs/react-three-fiber) + [@react-three/drei](https://github.com/pmndrs/drei) to drive three.js declaratively from React
- [Tailwind CSS 4](https://tailwindcss.com/) for page styling

## Getting started

Requires Node.js 18.18+ (20+ recommended).

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

| Command | Description |
| --- | --- |
| `npm run dev` | Start the dev server (Turbopack) |
| `npm run build` | Production build |
| `npm run start` | Serve the production build |
| `npm run lint` | Lint the project |

## How it works

```
src/
├── app/
│   └── page.tsx            # Demo scene: city coordinates, route list, globe config
├── components/ui/
│   └── globe.tsx           # World (canvas, lights, controls) + Globe (three-globe driver)
└── assets/
    └── globe.json          # Country GeoJSON used for the hex landmasses
```

- **`page.tsx`** holds the data: a list of named city coordinates, the routes between them (each route is just `{ start, end }`), and a `globeConfig` object controlling colors, atmosphere, arc timing, rotation, and the highlighted hub. The globe is loaded with `next/dynamic` and `ssr: false`, since WebGL only exists in the browser.
- **`World`** (in `globe.tsx`) sets up the react-three-fiber `Canvas`: scene with white fog, a fixed perspective camera, six directional lights, and `OrbitControls` configured for auto-rotation with pan/zoom disabled.
- **`Globe`** owns a `three-globe` instance imperatively (created once, then reconfigured via effects). From the route list it derives the point layer: it counts connections per city, scales each marker's radius by that count, dedupes shared endpoints, and colors the highlight city. Arc altitude comes from a small haversine helper (`calcArcAltitude`) that eases angular distance into a height range.

### Customizing

- **Add a city**: append it to `POINTS` in [`page.tsx`](src/app/page.tsx), then reference it from a route: `{ start: POINTS_RECORD["Tokyo"], end: POINTS_RECORD["Berlin"] }`.
- **Change the highlighted hub**: point `globeConfig.highlight` at any coordinates and color.
- **Tweak the look**: globe, atmosphere, and emissive colors, arc speed (`arcTime`), and rotation speed are all in `globeConfig`.

## Acknowledgements

- Concept inspired by the [GitHub homepage globe](https://github.blog/engineering/how-we-built-the-github-globe/)
- The globe component started from [Aceternity UI's GitHub Globe](https://ui.aceternity.com/components/github-globe) and was substantially reworked: typed three-globe accessors, config-driven hub highlighting, connection-weighted marker sizing, and distance-based arc altitude
- [three-globe](https://github.com/vasturiano/three-globe) by Vasco Asturiano does the heavy lifting on the sphere
