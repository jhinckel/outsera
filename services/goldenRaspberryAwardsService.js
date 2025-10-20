const sqliteDatabaseService = require('./sqliteDatabaseService');

function insertGoldenRaspberryAwards(itens) {
    sqliteDatabaseService.insertMovieBatch(itens);
}

async function loadGoldenRaspberryAwardsWinnerMovies() {
    return await sqliteDatabaseService.getWinnerMovies();
}

async function loadWorstAndBetterProducers() {
    const winners = await sqliteDatabaseService.getProducerYears();
    const producersInterval = calculateWinnersMaxAndMinInterval(winners);
    const maxAndMinProducers = findMaxAndMinProducersInterval(producersInterval);

    return maxAndMinProducers;
}

function findMaxAndMinProducersInterval(producersInterval) {
    let minIntervalProducers = [];
    let minInterval;
    let maxIntervalProducers = [];
    let maxInterval;

    for (var key in producersInterval) {
        if (producersInterval.hasOwnProperty(key)) {
            if (!minInterval || producersInterval[key].minInterval < minInterval) {
                minIntervalProducers = [];
                minIntervalProducers.push(createMinIntervalObject(key, producersInterval));
                minInterval = producersInterval[key].minInterval;
            } else if (producersInterval[key].minInterval == minInterval) {
                minIntervalProducers.push(createMinIntervalObject(key, producersInterval));
            }
            if (!maxInterval || producersInterval[key].maxInterval > maxInterval) {
                maxIntervalProducers = [];
                maxIntervalProducers.push(createMaxIntervalObject(key, producersInterval));
                maxInterval = producersInterval[key].maxInterval;
            } else if (producersInterval[key].maxInterval == maxInterval) {
                maxIntervalProducers.push(createMaxIntervalObject(key, producersInterval));
            }
        }
    }
    return { min: minIntervalProducers, max: maxIntervalProducers };
}

function calculateWinnersMaxAndMinInterval(winners) {
    let producersInterval = {};

    for (let i = 0; i < winners.length - 1; i++) {
        let producerId = i + 1;

        while (winners[i].producers == winners[producerId].producers) {
            if (!producersInterval[winners[i].producers]) {
                producersInterval[winners[i].producers] = {};
            }
            let yearDiff = winners[producerId].year - winners[i].year;

            if (!producersInterval[winners[i].producers].maxInterval || yearDiff > producersInterval[winners[i].producers].maxInterval) {
                producersInterval[winners[i].producers].maxInterval = yearDiff;
                producersInterval[winners[i].producers].maxPreviousWin = winners[i].year;
                producersInterval[winners[i].producers].maxFollowingWin = winners[producerId].year;
            }
            if (!producersInterval[winners[i].producers].minInterval || yearDiff < producersInterval[winners[i].producers].minInterval) {
                producersInterval[winners[i].producers].minInterval = yearDiff;
                producersInterval[winners[i].producers].minPreviousWin = winners[i].year;
                producersInterval[winners[i].producers].minFollowingWin = winners[producerId].year;
            }
            producerId++;
            i++;
        }
    }
    return producersInterval;
}

function createMaxIntervalObject(producer, producersInterval) {
    return {
        producer: producer,
        interval: producersInterval[producer].maxInterval,
        previousWin: producersInterval[producer].maxPreviousWin,
        followingWin: producersInterval[producer].maxFollowingWin
    }
}

function createMinIntervalObject(producer, producersInterval) {
    return {
        producer: producer,
        interval: producersInterval[producer].minInterval,
        previousWin: producersInterval[producer].minPreviousWin,
        followingWin: producersInterval[producer].minFollowingWin
    }
}

async function loadGoldenRaspberryAwardsMovies() {
    return await sqliteDatabaseService.getMovies();
}

module.exports = {
    loadGoldenRaspberryAwardsWinnerMovies,
    loadGoldenRaspberryAwardsMovies,
    loadWorstAndBetterProducers,
    insertGoldenRaspberryAwards
}

