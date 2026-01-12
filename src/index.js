const express = require('express');
const cors = require('cors');
const { getEvents } = require('./services/calendar.service');
const config = require('./config');

const app = express();

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
    res.send('Google Calendar API is running');
});

app.get('/events', async (req, res) => {
    try {
        const events = await getEvents();
        res.json(events);
    } catch (error) {
        console.error('Error fetching events:', error);
        res.status(500).json({ error: 'Failed to fetch events' });
    }
});

// For local development
if (require.main === module) {
    app.listen(config.port, () => {
        console.log(`Server is running on http://localhost:${config.port}`);
    });
}

// Export for Vercel
module.exports = app;
