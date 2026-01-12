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
            fields: 'files(id, name, mimeType, webViewLink, webContentLink, thumbnailLink, imageMediaMetadata(time))',
            pageSize: 50,
        });

        // Sort files by photo taken date (most recent first)
        const files = response.data.files || [];
        files.sort((a, b) => {
            const timeA = a.imageMediaMetadata?.time;
            const timeB = b.imageMediaMetadata?.time;

            // If both have EXIF time, sort by date (newest first)
            if (timeA && timeB) {
                // Convert EXIF date format "YYYY:MM:DD HH:MM:SS" to "YYYY-MM-DD HH:MM:SS"
                const dateA = new Date(timeA.replace(/^(\d{4}):(\d{2}):(\d{2})/, '$1-$2-$3'));
                const dateB = new Date(timeB.replace(/^(\d{4}):(\d{2}):(\d{2})/, '$1-$2-$3'));
                return dateB - dateA;
            }

            // Files without EXIF data go to the end
            if (!timeA && timeB) return 1;
            if (timeA && !timeB) return -1;

            // If neither has EXIF data, maintain original order
            return 0;
        });

        return files;
    } catch (error) {
        console.error('The Drive API returned an error: ' + error);
        throw error;
    }
};

module.exports = {
    getFiles,
};
