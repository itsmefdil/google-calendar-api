const { google } = require('googleapis');
const config = require('../config');
const { getAuthClient } = require('./googleAuth.service');

const SCOPES = ['https://www.googleapis.com/auth/calendar.readonly'];

const getEvents = async () => {
    if (!config.googleCalendarId) {
        throw new Error('GOOGLE_CALENDAR_ID environment variable is not set');
    }

    try {
        const auth = getAuthClient(SCOPES);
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
