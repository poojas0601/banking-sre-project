const express = require('express');
const app = express();

app.get('/data', (req, res) => {
    res.send('Hello from backend!');
});

app.listen(3001, () => console.log('Backend listening on 3001'));

