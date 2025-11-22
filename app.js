// app.js
const express = require('express');
const app = express();
const port = process.env.PORT || 4000;

// Define a simple route
app.get('/', (req, res) => {
  res.send('Hello, World! This is a simple Node.js web app.');
});

// Another route
app.get('/about', (req, res) => {
  res.send('This is the About page.');
});

app.listen(port, '0.0.0.0', () => {
  console.log(`Server is running on http://0.0.0.0:${port}`);
});


