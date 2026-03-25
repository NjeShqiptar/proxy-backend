const express = require('express');
const cors = require('cors');
const axios = require('axios');

const app = express();

// This allows your GitHub Pages frontend to talk to this server
app.use(cors()); 

// The route that handles the fetching
app.get('/proxy', async (req, res) => {
    const targetUrl = req.query.url;
    
    if (!targetUrl) {
        return res.status(400).send('Please provide a URL to fetch.');
    }

    try {
        // The server fetches the website on your behalf
        console.log(`Fetching: ${targetUrl}`);
        const response = await axios.get(targetUrl);
        
        // Sends the website's HTML back to your frontend
        res.send(response.data);
    } catch (error) {
        res.status(500).send('Error fetching the website.');
    }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Backend Proxy Engine running on port ${PORT}`);
});
