const rootPath = require('path').dirname(require.main.filename || process.mainModule.filename);

process.env.NODE_CONFIG_DIR = rootPath + '/config/environment';

const fs = require('fs');
const logger = require('log4js').getLogger('administration');
const users = require('../config/users.json');

const ENVIRONMENTS = Object.freeze({
    "PRODUCTION": "production",
    "HOMOLOGATION": "homologation",
    "FILESYSTEM": "filesystem",
    "DEVELOPMENT": "development"
});

var configuration = require('../config/configuration.json');

var getConfiguration = function() {
    return configuration;
}

function readConfigFile(req) {
    return __dirname.replace('services', '') + 'config/' + req.query.file;
}

function isProduction() {
    if (process.env.NODE_ENV === ENVIRONMENTS.PRODUCTION) {
        return true;
    }
    return false;
}

module.exports = {
    readConfigFile,
    configuration: getConfiguration,
    ENVIRONMENT: process.env.NODE_ENV,
    ENVIRONMENTS,
    isProduction
}
