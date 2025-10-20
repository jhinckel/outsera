const tzOffset = require('tz-offset');
const { configuration } = require('../services/configurationService');
const constants = require('../definitions/constants');

(function () {
    var $D = Date;
    var $P = $D.prototype;

    $D.parseDateFormat = function (s, fx) {
        var date = new String(s);
        return new Date(date.substring(0,4), parseInt(date.substring(4, 6)) - 1, date.substring(6, 8)); 
    };	
}());

Date.prototype.toTimezoneDate = function(timezone) {
    return this.convertToTimezoneDate(timezone);
};

Date.prototype.toTimeInformation = function(timezone) {
    var now = this.convertToTimezoneDate(timezone);
    var time = {};

    time.hours = ('0' + now.getHours()).slice(-2) + ':' + ('0' + now.getMinutes()).slice(-2) + ':' + ('0' + now.getSeconds()).slice(-2);
    time.date = now.toUsDateOnlyDigits(timezone);
    time.ticks = now.getTime();

    return time;
}

Date.prototype.toTimezoneFullTime = function(timezone) {
    var now = this.convertToTimezoneDate(timezone);
    const day = now.getDate();
    const month = now.getMonth() + 1;
    const year = now.getFullYear();
    const timeOptions = {hour: '2-digit', minute:'2-digit'};

    return day.addLeadZeros(2) + '/' + month.addLeadZeros(2) + '/' + year + ' ' +  now.toLocaleTimeString([], timeOptions);
};

Date.prototype.toUsDateOnlyDigits = function(timezone) {
    var now = this.convertToTimezoneDate(timezone);
    const day = now.getDate();
    const month = now.getMonth() + 1;
    const year = now.getFullYear();

    return '' + year + month.addLeadZeros(2) + day.addLeadZeros(2);
};

Date.prototype.toDateDigits = function() {
    const day = this.getDate();
    const month = this.getMonth() + 1;
    const year = this.getFullYear();

    return '' + year + month.addLeadZeros(2) + day.addLeadZeros(2);
};

Date.prototype.toBrDate = function() {
    const day = this.getDate();
    const month = this.getMonth() + 1;
    const year = this.getFullYear();

    return '' + day.addLeadZeros(2) + '/' + month.addLeadZeros(2) + '/' + year;
};

Date.prototype.fromUsDateOnlyDigits = function() {
    var now = this.convertToTimezoneDate(timezone);
    const day = now.getDate();
    const month = now.getMonth() + 1;
    const year = now.getFullYear();

    return '' + year + month.addLeadZeros(2) + day.addLeadZeros(2);
};

Date.prototype.addMonths = function(months) {
    this.setMonth(this.getMonth() + months);

    return this;
}

Date.prototype.addDays = function(days) {
    this.setDate(this.getDate() + days);

    return this;
}

Date.prototype.convertToTimezoneDate = function(timezone) {
    var tz = (tzOffset.offsetOf(timezone));
    var gmt = this.getTimezoneOffset();

    return new Date(this.getTime() - ((tz - gmt) * constants.MILISECONDS_TO_MINUTES));
}
