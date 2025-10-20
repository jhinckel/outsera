const fs = require('fs');
const log4js = require('log4js');
const logger = log4js.getLogger('app');
const LOG4JS_CONFIG_FILE_PATH = __dirname + '/../config/log4js.json';
const handlebars = require('handlebars');

const logLevels = {
    levels: [{
        level: 'TRACE'
    }, {
        level: 'DEBUG'
    }, {
        level: 'INFO'
    }, {
        level: 'WARN'
    }, {
        level: 'ERROR'
    }, {
        level: 'FATAL'
    }
]};

var setup = function () {
    log4js.configure(LOG4JS_CONFIG_FILE_PATH);
}

function addRemoteLog(request) {
    const logEntry = request.body;

    if (logEntry) {
       switch(logEntry.level) {
            case 1:
              logger.debug(logEntry.message, logEntry.extraInfo);
              break;
            case 2:
              logger.info(logEntry.message, logEntry.extraInfo);
              break;
            case 3:
              logger.warn(logEntry.message, logEntry.extraInfo);
              break;
            case 4:
              logger.error(logEntry.message, logEntry.extraInfo);
              break;
            case 5:
              logger.fatal(logEntry.message, logEntry.extraInfo);
              break;
        }
    }
}

function changeLogLevel(logLevel) {
    if (logLevels.levels.some(e => e.level === logLevel)) {
        logger.info('Changing log Level to: ', logLevel);
        var log4jsConfigFile = getConfigFile();
    
        log4jsConfigFile.categories.default.level = logLevel;
        log4jsConfigFile.categories.remote.level = logLevel;
    
        fs.writeFileSync(LOG4JS_CONFIG_FILE_PATH, JSON.stringify(log4jsConfigFile, null, 4));
        setup();
    } else {
        throw new Error('Invalid LOG level!');
    }
}

function getLogLevel() {
    return getConfigFile().categories.default.level;
}

function getConfigFile() {
    return JSON.parse(fs.readFileSync(LOG4JS_CONFIG_FILE_PATH, 'utf8'));
}

function buildHtmlPage(logLevels, selectedLogLevel, files) {
    logLevels.levels.forEach(element => {
        if (element.level === selectedLogLevel) {
            element.selected = true;
        } else {
            element.selected = false;
        }
    });
    let data = {
        files: files.files,
        logLevels: logLevels.levels,
    }
    let page = readFile('./pages/logs.html');
    let template = handlebars.compile(page);

    return template(data);
}

function readLogFileList() {
    const files = fs.readdirSync('./logs');

    return {files: files};
}

function readFile(file) {
    return fs.readFileSync(file, {encoding: 'utf-8'});
}

module.exports = {
    setup,
    addRemoteLog,
    changeLogLevel,
}
