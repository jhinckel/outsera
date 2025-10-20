Number.prototype.addLeadZeros = function(size) {
    if (this < (10 * (size - 1))) {
        let finalValue = new String(this);

        for (let index = finalValue.length; index < size; index++) {
            finalValue = '0'.concat(finalValue);
        }
        return finalValue;
    }
    return this;
}