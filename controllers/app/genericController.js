const httpService = require('../services/httpService');
const logger = require('log4js').getLogger('app');

var run = function(requestSettings, context) {
    return new Promise((resolve, reject) => {
        httpService.sendRequest(requestSettings, context).then(result => {
            resolve(result);
        }).catch(err => {
            logger.error(`Error when called ${requestSettings.path}: `, err);
            resolve({sucesso: false});
        });
    });
}

module.exports = {
    start: run
};