# Google Calendar API

A simple Node.js/Express API to fetch events from a Google Calendar using a Service Account. This project is ready for deployment on Vercel.

## Features

- Fetches upcoming events from a specified Google Calendar.
- Uses a Service Account for server-to-server authentication.
- Returns events in JSON format.
- CORS enabled.

## Prerequisites

- Node.js or Bun
- A Google Cloud Project with the Calendar API enabled.
- A Service Account with access to the target calendar.
- `credentials.json` from your Service Account.

## Installation

1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd google-calendar-api
   ```

2. Install dependencies:
   ```bash
   bun install
   # or
   npm install
   ```

## Configuration

1. Create a `.env` file in the root directory (based on `.env.example`):
   ```bash
   cp .env.example .env
   ```

2. Configure the following environment variables:

   - `PORT`: Server port (default: 3001).
   - `GOOGLE_CALENDAR_ID`: The ID of the calendar you want to fetch events from (e.g., `primary` or `c_xxxxxxxx@group.calendar.google.com`).
   - `GOOGLE_SERVICE_ACCOUNT_JSON`: The content of your Service Account's `credentials.json` file.

   **Note:** Since `.env` files often don't handle multi-line JSON strings well found in service account keys, you can base64 encode the content.

   **Helper Script:**
   We provide a script to easily base64 encode your `credentials.json`:
   ```bash
   bun run scripts/encode_credentials.js
   ```
   Paste the output into your `.env` file as `GOOGLE_SERVICE_ACCOUNT_JSON`.

## Usage

Start the development server:

```bash
bun run dev
# or
npm run dev
```

The server will start at `http://localhost:3001`.

## key Endpoints

### `GET /`
Returns a status message indicating the API is running.

### `GET /events`
Returns a list of upcoming events from the configured calendar.

**Response:**
```json
[
  {
    "kind": "calendar#event",
    "etag": "\"3416...\"",
    "id": "...",
    "status": "confirmed",
    "htmlLink": "https://www.google.com/calendar/event?eid=...",
    "created": "2024-01-01T10:00:00.000Z",
    "updated": "2024-01-01T10:00:00.000Z",
    "summary": "Meeting with Team",
    "start": {
      "dateTime": "2024-01-02T10:00:00+07:00",
      "timeZone": "Asia/Jakarta"
    },
    "end": {
      "dateTime": "2024-01-02T11:00:00+07:00",
      "timeZone": "Asia/Jakarta"
    }
  }
]
```

## Project Structure

```
├── src/
│   ├── config/         # Environment configuration
│   ├── services/       # Google Calendar logic
│   └── index.js        # Entry point and Express app
├── scripts/            # Utility scripts
├── vercel.json         # Vercel deployment config
└── package.json
```

## Deployment

### Vercel

This project is configured for Vercel.

1. Import the project into Vercel.
2. Add the Environment Variables (`GOOGLE_CALENDAR_ID`, `GOOGLE_SERVICE_ACCOUNT_JSON`) in the Vercel dashboard.
3. Deploy.
