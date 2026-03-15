const express = require('express');
const logger = require('./logger');
const routes = require('./routes');
// Tuodaan moduulit

const app = express()
const port = 3000 // Käytetään porttia 3000

logger.info('[MAIN] Starting');

app.use('/', routes); 

const server = app.listen(port, () => {
    console.log(`Server running on port ${port}`);
});

process.on('SIGINT', () => {
    logger.info('[MAIN] Stopping');
    server.close(() => process.exit(0));
});