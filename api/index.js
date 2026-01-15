const express = require('express');
const path = require('path');

const app = express();

// serve static files
app.use(express.static(path.join(__dirname, '..', 'public')));

// fallback ke index.html
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, '..', 'public', 'index.html'));
});

module.exports = app;
