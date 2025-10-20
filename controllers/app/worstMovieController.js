const logger = require('log4js').getLogger('app');
const goldenRaspberryAwardsService = require('../../services/goldenRaspberryAwardsService');

var getGoldenRaspberryAwardsWinnerMovies = async function() {
    return await goldenRaspberryAwardsService.loadGoldenRaspberryAwardsWinnerMovies();
}

var getGoldenRaspberryAwardsMovies = async function() {
    return await goldenRaspberryAwardsService.loadGoldenRaspberryAwardsMovies();
}

var getWorstAndBetterProducers = async function() {
    return await goldenRaspberryAwardsService.loadWorstAndBetterProducers();
}

module.exports = {
    getGoldenRaspberryAwardsWinnerMovies,
    getGoldenRaspberryAwardsMovies,
    getWorstAndBetterProducers
};