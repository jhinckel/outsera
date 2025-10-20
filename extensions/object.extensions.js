// Object.prototype.isEmpty = function() {
//     return Object.keys(this).length === 0;
// }

function index(obj, key) {
    if (typeof key == 'string') {
        return index(obj, key.split('.'));
    } else if (key.length == 0) {
        return obj;
    } else {
        return index(obj[key[0]], key.slice(1));
    }
}

(function () {
    var $O = Object;
    var $P = $O.prototype;

    $O.valueFromStringKey = function (obj, strKey) {
        return index(obj, strKey);
    };	
}());