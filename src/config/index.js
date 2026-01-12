require('dotenv').config();

const config = {
    port: process.env.PORT || 3001,
    googleCalendarId: process.env.GOOGLE_CALENDAR_ID,
    googleDriveFolderId: process.env.GOOGLE_DRIVE_FOLDER_ID,
    googleServiceAccountJson: process.env.GOOGLE_SERVICE_ACCOUNT_JSON,
};

// Optional: Validate critical config
if (!config.googleCalendarId) {
    console.warn('WARNING: GOOGLE_CALENDAR_ID is not set.');
}

module.exports = config;
