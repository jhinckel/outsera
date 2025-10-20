const fileService = require('../services/fileService');
const goldenRaspberryAwardsService = require('../services/goldenRaspberryAwardsService');
const papa = require('papaparse');

const readGoldenRaspberryAwardsCsvFile = function() {
    return fileService.readFileStream('./data/Movielist.csv');
}

const insertMovies = function() {
    const csvFile = readGoldenRaspberryAwardsCsvFile();

    papa.parse(csvFile, {
        complete: function(results) {
            const parsedData = results.data;
            const newData = parsedData.map(item => {
                if (item.winner == 'yes') {
                    item.winner = true;                    
                } else {
                    item.winner = false;
                }
                item.year = parseInt(item.year);
                return item;
            });
            goldenRaspberryAwardsService.insertGoldenRaspberryAwards(newData);
        },
        header: true,
    });

}

module.exports = {
    insertMovies
}