# CausalFunnel — User Analytics Application

A full-stack application that tracks user interactions (page views, clicks) on a webpage and displays them in a dashboard with session views and click heatmaps.

Built as part of the CausalFunnel Full Stack Engineer assignment.

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | Next.js 14 (App Router) + Tailwind CSS v3 |
| Backend | Node.js + Express.js |
| Database | MongoDB Atlas (Mongoose ODM) |
| Tracking Script | Vanilla JavaScript |

## Project Structure

```
causal_funnel/
├── server/           # Express.js backend API
├── client/           # Next.js dashboard frontend
├── tracker/          # Tracking script + demo page
└── README.md
```

## Setup Instructions

### Prerequisites

- Node.js (v18 or higher)
- npm
- MongoDB Atlas account (free tier works fine)

### 1. Clone the repo

```bash
git clone https://github.com/your-username/causal_funnel.git
cd causal_funnel
```

### 2. Backend setup

```bash
cd server
npm install
```

Create a `.env` file in the `server/` directory:

```
PORT=5000
MONGO_URI=mongodb+srv://<username>:<password>@<cluster>.mongodb.net/causalfunnel?retryWrites=true&w=majority
```

Start the backend:

```bash
npm run dev
```

The API will be running at `http://localhost:5000`.

### 3. Frontend setup

```bash
cd client
npm install
```

Create a `.env` file in the `client/` directory (already included):

```
NEXT_PUBLIC_API_URL=http://localhost:5000/api
```

Start the frontend:

```bash
npm run dev
```

The dashboard will be available at `http://localhost:3000`.

### 4. Test with the demo page

Open `tracker/demo.html` in your browser. Click around to generate events. Then check the dashboard to see:

- **Sessions view** — list of all tracked sessions with event counts
- **Session detail** — click any session to see the ordered event timeline
- **Heatmap** — select the demo page URL and see where clicks occurred

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/events` | Store a new tracking event |
| GET | `/api/sessions` | List all sessions with event counts |
| GET | `/api/sessions/:id` | Get all events for a specific session |
| GET | `/api/heatmap?url=<pageUrl>` | Get click data for heatmap visualization |
| GET | `/api/heatmap/pages` | List all pages with click data |

### Event Payload Format

```json
{
  "sessionId": "uuid-string",
  "eventType": "page_view | click",
  "pageUrl": "https://example.com/page",
  "timestamp": "2024-01-15T10:30:00.000Z",
  "clickX": 450,
  "clickY": 320,
  "viewportWidth": 1920,
  "viewportHeight": 1080
}
```

## How the Tracking Script Works

The tracking script (`tracker/tracker.js`) is a self-contained vanilla JS file that can be embedded on any page:

```html
<script src="tracker.js" data-api="http://localhost:5000/api"></script>
```

- **Session ID** is generated once and stored in `localStorage`
- **Page views** are tracked automatically on `DOMContentLoaded`
- **Clicks** are tracked via a global `click` event listener, capturing x/y coordinates and viewport dimensions
- Events are sent using `navigator.sendBeacon` for reliability (with `fetch` fallback)

## Assumptions & Trade-offs

1. **Session persistence** — Sessions are identified by a UUID stored in `localStorage`. This means sessions persist across page reloads but not across different browsers or incognito tabs. Chose `localStorage` over cookies for simplicity.

2. **No authentication** — The API endpoints are open. In production, you'd want API keys or auth tokens for the event ingestion endpoint and proper auth for the dashboard.

3. **Click coordinates** — Click positions are stored as raw pixel values along with viewport dimensions. This allows normalizing positions on the heatmap regardless of screen size differences.

4. **No batching** — Events are sent individually as they happen. For high-traffic sites, you'd want to batch events and flush periodically to reduce network requests.

5. **Heatmap visualization** — Uses a simple dot-based approach with density-based sizing. A production heatmap would use canvas-based gradient rendering for smoother visualization.

6. **No rate limiting** — The backend doesn't implement rate limiting. In production, you'd want to add this to prevent abuse of the event ingestion endpoint.
