const fs = require('fs');

function loadAllExtensions() {
    const files = getFilesFromPath(__dirname, 'extensions.js');

    if (files) {
        for (let index = 0; index < files.length; index++) {
            require(__dirname + '/' + files[index]);
        }
    }
}

function getFilesFromPath(path, extension) {
    let dir = fs.readdirSync(path);
    let regex = new RegExp(`[a-zA-Z]+.${extension}`);

    return dir.filter(elm => elm.match(regex, 'ig'));
}

loadAllExtensions();