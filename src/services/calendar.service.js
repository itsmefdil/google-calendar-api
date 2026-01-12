const { google } = require('googleapis');
const config = require('../config');

const SCOPES = ['https://www.googleapis.com/auth/calendar.readonly'];

const getAuthClient = () => {
    const credentials = config.googleServiceAccountJson;
    if (!credentials) {
        throw new Error('GOOGLE_SERVICE_ACCOUNT_JSON environment variable is not set');
    }

    // Support both JSON string and parsed object
    let keys;
    try {
        keys = JSON.parse(credentials);
    } catch (e) {
        // Attempt to handle Base64 encoded JSON
        try {
            const decoded = Buffer.from(credentials, 'base64').toString('utf-8');
            keys = JSON.parse(decoded);
        } catch (innerError) {
            console.error('Original parse error:', e.message);
            throw new Error('Failed to parse GOOGLE_SERVICE_ACCOUNT_JSON. Ensure it is a valid JSON string.');
        }
    }

    if (!keys || !keys.project_id) {
        throw new Error('GOOGLE_SERVICE_ACCOUNT_JSON appears invalid (missing project_id)');
    }

    return google.auth.fromJSON(keys);
};

const getEvents = async () => {
    if (!config.googleCalendarId) {
        throw new Error('GOOGLE_CALENDAR_ID environment variable is not set');
    }

    try {
        const auth = getAuthClient();
        auth.scopes = SCOPES;
        const calendar = google.calendar({ version: 'v3', auth });

        const response = await calendar.events.list({
            calendarId: config.googleCalendarId,
            timeMin: new Date().toISOString(),
            maxResults: 20,
            singleEvents: true,
            orderBy: 'startTime',
        });

        return response.data.items;
    } catch (error) {
        console.error('The API returned an error: ' + error);
        throw error;
    }
};

module.exports = {
    getEvents,
};
