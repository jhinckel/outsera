const specialChars = ['\n', '\t'];

String.prototype.removeSpecialChars = function () {
    let newString;

    for (let i = 0; i < specialChars.length; i++) {
        newString = this.replace(new RegExp(specialChars[i], 'g'), ' ');
    }
    return newString;
};

String.prototype.replaceAll = function(search, replacement) {
    return this.replace(new RegExp(search, 'g'), replacement);
};

// String.prototype.