const express = require('express');
const router = express.Router();
const counter = require('./counter');
const logger = require('./logger');
// Tuodaan tarpeelliset moduulit

router.get('/counter-increase', (req, res) => {
    logger.info("[ENDPOINT] GET '/counter-increase'");
    res.json({ counter: counter.increase() });
}); 

router.get('/counter-read', (req, res) => {
    logger.info("[ENDPOINT] GET '/counter-read'");
    res.json({ counter: counter.read() });
});

router.get('/counter-reset', (req, res) => {
    logger.info("[ENDPOINT] GET '/counter-reset'");
    res.json({ counter: counter.reset() });
});

module.exports = router;