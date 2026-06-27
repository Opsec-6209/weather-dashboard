# Weather Dashboard

A dynamic weather dashboard built with **React** and **Tailwind CSS**. Features adaptive themes, glassmorphism UI, and simulated weather data.

## Features

- **Dynamic Themes** -- The entire app (background gradient, text, glass opacity) transitions based on the current weather condition (Clear, Rain, Snow, Thunderstorm, etc.)
- **Glassmorphism UI** -- Translucent panels with backdrop blur let the dynamic background shine through
- **Smooth CSS Transitions** -- 700ms transitions on all theme changes for a polished feel
- **City Search** -- Type any city name to fetch simulated weather
- **5-Day Forecast** -- Scrollable forecast cards with daily high/low temperatures
- **Lucide Icons** -- Clean, consistent weather icons for every condition

## Supported Weather Conditions

| Condition | Theme |
|---|---|
| Clear | Warm amber/orange gradient |
| Partly Cloudy | Sky blue gradient |
| Cloudy | Muted gray gradient |
| Rain | Deep blue gradient |
| Heavy Rain | Dark slate gradient |
| Thunderstorm | Purple/indigo gradient |
| Snow | Frosty white/light blue gradient |
| Fog | Soft gray gradient |
| Drizzle | Steel blue gradient |

## Preset Cities

Berlin, London, New York, Tokyo, Sydney, Dubai, Moscow, Rio de Janeiro, Cairo, Bangkok, Paris, Toronto

Unknown cities fall back to a random preset with a toast notification.

## Tech Stack

- [React](https://react.dev) 19
- [Vite](https://vite.dev) 8
- [Tailwind CSS](https://tailwindcss.com) 4
- [Lucide React](https://lucide.dev) icons

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

## Build

```bash
npm run build
npm run preview
```
