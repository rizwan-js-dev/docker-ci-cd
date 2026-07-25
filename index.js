require('dotenv').config();
const express = require('express');
const app = express();

const PORT = process.env.PORT || 3000;
const APP_MESSAGE = process.env.APP_MESSAGE || 'Hello, default message!';

app.get('/', (req, res) => {
  res.json({
    message: APP_MESSAGE,
    env: process.env.NODE_ENV || 'development',
  });
});

app.get('/health', (req, res) => res.send('OK'));

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});