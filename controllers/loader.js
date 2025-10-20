const fileService = require( '../services/fileService');
const appControllersPath = __dirname + '/app';

function loadApplicationControllers() {
    const files = fileService.readFilesFromDir(appControllersPath , '.js');
    const controllers = {};

    if (files) {
        for (let index = 0; index < files.length; index++) {
            controllers[files[index].replace('.js', '')] = require(appControllersPath + '/' + files[index]);
        }
    }
    return controllers;
}

module.exports = {
    loadApplicationControllers
}

