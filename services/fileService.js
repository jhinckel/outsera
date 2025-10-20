const fs = require('fs');
const logger = require('log4js').getLogger('app');

function createFileSync(filePath, fileContent) {
    try {
        fs.accessSync(filePath, fs.F_OK);
        logger.info(`File ${filePath} already exists!`);
    } catch (error) {
        fs.writeFileSync(filePath, fileContent, function (err) {
            if (err) {
                logger.error(`Can't create file ${filePath}.`, err);
            }
            logger.info(`File ${filePath} was created.`);
        });
    }
    return fs.readFileSync(filePath, 'utf8');
}

function readFileSync(filePath) {
    return fs.readFileSync(filePath, 'utf8');
}

function readFilesFromDir(path, extension) {
    let dir = fs.readdirSync(path);
    let regex = new RegExp(`[a-zA-Z]+.${extension}`);

    return dir.filter(elm => elm.match(regex, 'ig'));
}

function readFileStream(filePath) {
    return fs.createReadStream(filePath);
}

module.exports = {
    createFileSync,
    readFileSync,
    readFilesFromDir,
    readFileStream
}