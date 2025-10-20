const request = require('request-promise');
const fileService = require('./fileService');
const logger = require('log4js').getLogger('webservice');
const wsConfig = require('config');
const { wsCredentials, configuration } = require('./configurationService');
const httpRequests = require('../config/httpRequests');

const HTTPHeader = {
    //'Authorization': 'Basic ' + Buffer.from(wsCredentials).toString('base64'),
    'content-type': 'application/json'
};

const defaultWsBaseRequest = {
    uri: wsConfig.protocol + '://' + wsConfig.host + ':' + wsConfig.port
        + wsConfig.path,
    headers: HTTPHeader,
    json: true,
    //cert: cert,
    rejectUnauthorized: false
};

var buildRequestPayload = function(requestSettings, context) {
    var requestParams = Object.getOwnPropertyNames(requestSettings.params);
    let payload = {};
    let subKeyPattern = /\${[\w]*}/;
    let subKeyRegex = new RegExp(subKeyPattern);

    for (var i = 0; i < requestParams.length; i++) {
        let param = requestParams[i];
        let valueKey = requestSettings.params[param];
        let isOptional = valueKey.charAt(0) === '?';
        let isSubKey = isOptional ? false : subKeyRegex.test(valueKey);
        let val = null;

        if (isSubKey) {
            let value = subKeyRegex.exec(valueKey)[0].replace(/\${(\w*)}/, '$1');

            val = configuration()[value];
        } else {
            val = Object.valueFromStringKey(context, isOptional ? valueKey.substring(1, valueKey.length) : valueKey);
        }
        if (val || isOptional) {
            payload[param] = val;
        } else {
           throw new Error(`Request field missing: ${requestSettings.params[param]}`);
        }
    }
    return payload;
}

var buildWSRequest = function(requestSettings, context) {
    const requestBody = buildRequestPayload(requestSettings, context);
    const wsRequest = Object.assign({}, defaultWsBaseRequest);

    wsRequest.method = requestSettings.method;
    wsRequest.uri = wsRequest.uri + '/' + requestSettings.path;
    wsRequest.body = requestBody;

    if (requestSettings.method === 'GET') {
        delete wsRequest.headers['content-type'];
        delete wsRequest.json;
    }
    return wsRequest;
}

var sendRequest = async function(requestSettings, context) {
    const request = buildWSRequest(requestSettings, context);
    let httpResponse;

    if (requestSettings.path) {
        const retries = configuration().httpRetries;
        let counter = 0;
        
        httpResponse = await doHttpRequest(request, counter, retries);
    
        while (!httpResponse && counter <= retries) {
            httpResponse = await doHttpRequest(request, counter, retries);
            counter++;
        }
        if (httpResponse) {
            usageCounterService.updateCounters(requestSettings.path, 'none');
        }
    } else {
        httpResponse = request.body;
    }
    return httpResponse;
};

var doHttpRequest = function(httpRequest, counter, total) {
    return new Promise((resolve, reject) => {
        logger.info(`Doing a HTTP request (${counter + 1}/${total + 1}) to ${httpRequest.uri}`);
        request(httpRequest).then(data => {
            if (data && data.exceptionId) {
                saveWsError(httpRequest, data);
            } else {
                logger.debug('WS Response OK!');
            }
            resolve(data);
        }).catch(err => {
            saveWsError(httpRequest, err);
            resolve(null);
        });
    });
}

module.exports = {
    sendRequest
}