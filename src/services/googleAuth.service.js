const { google } = require('googleapis');
const config = require('../config');

const getAuthClient = (scopes) => {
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

    const auth = google.auth.fromJSON(keys);
    auth.scopes = scopes;
    return auth;
};

module.exports = {
    getAuthClient,
};
