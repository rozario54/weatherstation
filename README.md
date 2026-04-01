# 🌤️ WeatherFlow – IoT Weather Dashboard

A soft, modern Google Weather-inspired IoT dashboard built with React + Vite + Tailwind CSS + Recharts.

## Features

- **Live Weather Hero** – Large temperature display, animated gradient background, condition emoji, location & time
- **Quick Info Cards** – Humidity, Pressure, Rainfall, Feels Like
- **Hourly Forecast** – Horizontal scrollable cards with rain indicators
- **Charts** – Temperature trend (area), Humidity trend (area), Rainfall (bar)
- **Filters** – 1h / 24h / 7d / 30d / Custom date range; Hourly / Daily / Monthly aggregation
- **Export** – CSV and JSON download buttons
- **Auto-refresh** – Refreshes latest data every 60 seconds
- **Mock data fallback** – Works out of the box without a backend

## Tech Stack

- React 18 + Vite 5
- Tailwind CSS 3
- Recharts
- Axios
- date-fns
- Lucide React icons
- Google Fonts: Nunito (display) + DM Sans (body)

## Setup

```bash
npm install
npm run dev
```

## API Endpoints Expected

| Method | URL | Description |
|--------|-----|-------------|
| GET | `/api/weather/latest` | Returns latest sensor reading |
| GET | `/api/weather/history` | Returns historical data (`?range=24h`) |
| GET | `/api/weather/aggregate` | Returns aggregated data (`?period=hourly&range=24h`) |
| GET | `/api/weather/export` | Returns CSV/JSON file (`?format=csv&range=24h`) |

### Expected JSON shape for `/latest`
```json
{
  "temperature": 29.4,
  "condition": "Partly Cloudy",
  "location": "My Station",
  "humidity": 72,
  "pressure": 1013,
  "rainfall": 0.8,
  "feels_like": 32,
  "wind_speed": 14,
  "uv_index": 5,
  "timestamp": "2024-01-15T10:30:00Z"
}
```

### Expected JSON shape for `/history` and `/aggregate`
Array of readings:
```json
[
  {
    "timestamp": "2024-01-15T10:00:00Z",
    "temperature": 28.5,
    "humidity": 70,
    "pressure": 1012,
    "rainfall": 0,
    "feels_like": 31
  }
]
```

## Build for Production

```bash
npm run build
```

Output is in the `/dist` folder.

## Design Notes

- **Material You** inspired with soft sky-blue to indigo gradients
- Animated hero background with floating orbs
- Rounded corners everywhere (3xl, 4xl radius)
- Skeleton loading states
- Mobile-first responsive layout
- Smooth CSS transitions and hover effects
- Rainfall highlighted in blue when active
