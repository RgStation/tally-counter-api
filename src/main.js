const express = require('express');
const app = express();
const routes = require('./routes');
const logger = require('./logger');

const PORT = 3000;

logger.info('[MAIN] Starting');

app.use('/', routes);

const server = app.listen(PORT, () => {
  logger.info(`[MAIN] Server running on port ${PORT}`);
});

process.on('SIGINT', () => {
  logger.info('[MAIN] Stopping');
  server.close(() => process.exit(0));
});