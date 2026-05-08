# 🛰️ Real-Time ISS and News Intelligence

A mission-control style dashboard that tracks the International Space Station in real-time and delivers the latest global news — powered by React, Vite, Tailwind CSS, Leaflet, and Chart.js.

## 🚀 Features

- **Live ISS Tracking** — Real-time position on an interactive Leaflet map, auto-refreshes every 5 seconds
- **ISS Speed Trend Chart** — Live speed history plotted using Chart.js
- **Breaking News Feed** — Fetches top headlines via NewsAPI with search, sort, and refresh
- **AI Assistant** — Floating chat window powered by Google Gemini API
- **Light / Dark Mode** — Toggle between themes

## 🛠️ Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | React 18 + Vite |
| Styling | Tailwind CSS v4 |
| Map | Leaflet + react-leaflet |
| Charts | Chart.js + react-chartjs-2 |
| Icons | lucide-react |
| Toasts | react-hot-toast |
| HTTP | axios |
| AI | Google Gemini API |
| News | NewsAPI.org |

## ⚙️ Setup

```bash
# 1. Clone the repo
git clone <your-repo-url>
cd FOAI_END-SEM

# 2. Install dependencies
npm install

# 3. Set up environment variables
cp .env.example .env
# Edit .env and add your API keys

# 4. Run dev server
npm run dev
```

## 🔑 Environment Variables

| Variable | Description | Source |
|----------|-------------|--------|
| `VITE_NEWS_API_KEY` | NewsAPI key | https://newsapi.org |
| `VITE_GEMINI_API_KEY` | Gemini AI key | https://makersuite.google.com |

## 📁 Project Structure

```
src/
├── components/      # Reusable UI components
├── context/         # React Context providers
├── hooks/           # Custom React hooks
├── services/        # API service modules
└── utils/           # Helper utilities
```

## 👨‍💻 Author

End-Semester Project — Foundations of AI (FOAI)
