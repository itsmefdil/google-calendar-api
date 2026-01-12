# Google API Bridge (Calendar & Drive)

A simple Node.js/Express API to fetch data from Google Calendar and Google Drive using a Service Account. This project is ready for deployment on Vercel.

## Features

- **Google Calendar**: Fetches upcoming events from a specified calendar.
- **Google Drive**: Fetches images and files from a specified folder (Gallery).
- Centralized authentication using a Service Account.
- CORS enabled for easy frontend integration.

## Prerequisites

- [Node.js](https://nodejs.org/) or [Bun](https://bun.sh/)
- A Google Cloud Project.
- Service Account with necessary permissions.

## Google API Setup Guide

To use this API, you need to set up a Google Cloud Project and a Service Account.

### 1. Google Cloud Console
1.  Go to the [Google Cloud Console](https://console.cloud.google.com/).
2.  Create a new project or select an existing one.
3.  **Enable APIs**:
    - Go to **APIs & Services > Library**.
    - Search for and enable **Google Calendar API**.
    - Search for and enable **Google Drive API**.

### 2. Create a Service Account
1.  Go to **APIs & Services > Credentials**.
2.  Click **Create Credentials > Service Account**.
3.  Give it a name and click **Create and Continue**.
4.  (Optional) Assign roles like `Viewer`, though specific resource sharing is usually enough.
5.  Click on the newly created service account, go to the **Keys** tab.
6.  Click **Add Key > Create new key**, select **JSON**, and download the file.

### 3. Share Resources with Service Account
- **For Calendar**: Open your Google Calendar settings, find the "Share with specific people" section, and add the service account's email address (found in the JSON file).
- **For Drive Folder**: Open the Google Drive folder you want to use, click **Share**, and add the service account's email address as a **Viewer**.

## Installation

1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd google-api-bridge
   ```

2. Install dependencies:
   ```bash
   bun install
   # or
   npm install
   ```

## Configuration

1. Create a `.env` file based on `.env.example`:
   ```bash
   cp .env.example .env
   ```

2. Configure environment variables:
   - `GOOGLE_CALENDAR_ID`: The ID of your calendar (found in Calendar Settings).
   - `GOOGLE_DRIVE_FOLDER_ID`: The ID of your Google Drive folder (the string in the folder URL).
   - `GOOGLE_SERVICE_ACCOUNT_JSON`: The content of your service account JSON file.

   **Helper Script to encode JSON:**
   Since `.env` files can be picky with JSON, we recommend base64 encoding it:
   ```bash
   node scripts/encode_credentials.js <path-to-your-json-file>
   ```
   Copy the output directly into your `.env`.

## Usage

Start the server:
```bash
bun run dev
```
The server will start at `http://localhost:3999`.

## Key Endpoints

### `GET /events`
Returns upcoming events from Google Calendar.

### `GET /gallery`
Returns a list of files/images from the specified Google Drive folder.

## Deployment

### Vercel
1. Import the project to Vercel.
2. Add the environment variables from your `.env`.
3. Deploy.
