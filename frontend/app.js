const express = require('express');
const axios = require('axios');
const app = express();
const backendURL = process.env.BACKEND_URL || 'http://backend:3001';

app.get('/', async (req, res) => {
    try {
        const response = await axios.get(`${backendURL}/data`);
        res.send(`Frontend here! Backend says: ${response.data}`);
    } catch (err) {
        res.send(`Frontend here! Backend is down.`);
    }
});

app.listen(3000, () => console.log('Frontend listening on 3000'));

