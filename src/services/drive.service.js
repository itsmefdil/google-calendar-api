const { google } = require('googleapis');
const config = require('../config');
const { getAuthClient } = require('./googleAuth.service');

const SCOPES = ['https://www.googleapis.com/auth/drive.readonly'];

const getFiles = async () => {
    if (!config.googleDriveFolderId) {
        throw new Error('GOOGLE_DRIVE_FOLDER_ID environment variable is not set');
    }

    try {
        const auth = getAuthClient(SCOPES);
        const drive = google.drive({ version: 'v3', auth });

        const response = await drive.files.list({
            q: `'${config.googleDriveFolderId}' in parents and trashed = false`,
            fields: 'files(id, name, mimeType, webViewLink, webContentLink, thumbnailLink)',
            pageSize: 50,
        });

        return response.data.files;
    } catch (error) {
        console.error('The Drive API returned an error: ' + error);
        throw error;
    }
};

module.exports = {
    getFiles,
};
