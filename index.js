// server.js

const express = require('express');
const app = express();

// Enable CORS for FCC testing
const cors = require('cors');
app.use(cors({ optionsSuccessStatus: 200 }));

// Serve static files from /public
app.use(express.static('public'));

// Root route serves the landing page
app.get('/', (req, res) => {
  res.sendFile(__dirname + '/views/index.html');
});

// API endpoint for header parsing
app.get('/api/whoami', (req, res) => {
  res.json({
    ipaddress: req.ip,
    language: req.headers['accept-language'],
    software: req.headers['user-agent']
  });
});


// Start the server
const port = process.env.PORT || 3000;
app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});