const logger = require('./logger');

let counter = 0;

function read() {
    logger.info(`[COUNTER] read ${counter}`);
    return counter;
} // Luetaan counter muuttujan arvo ja logataan

function increase() {
    counter++;
    logger.info(`[COUNTER] increase ${counter}`);
} // Lisätään muuttujan arvoon yksi ja logataan

function reset() {
    counter = 0;
    logger.info(`[COUNTER] zeroed ${counter}`);
    return counter;
} // Nollataan ja logataan

module.exports = {
    read,
    increase,
    reset
}; // Viedään funktiot muiden moduulien käytettäviksi