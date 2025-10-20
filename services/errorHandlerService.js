const { configuration } = require('./configurationService');
const logger = require('log4js').getLogger('error');

function onError(err, req, res, next) {
    if (err) {
        logger.error(err);
        res.status(400).send({ error: err.message });
    } else {
        next();
    }
}

function buildDefaultOutOfServiceMessage(payload) {
    payload.output = {};

    cloudantService.saveErrors(payload);
    logger.error('Can\'t access some service: ', payload);
    
    if (!payload.context.error) {
        payload.output.text = [configuration().firstErrorMessage];
        payload.context.error = true;
    } else {
        payload.output.text = [configuration().secondErrorMessage];
    }
    return payload;
}

function buildExpiredSessionMessage(payload) {
    payload.output = {};
    
    payload.output.text = [configuration().expiredSessionMessage];

    return payload;
}

module.exports = {
    onError,
    buildDefaultOutOfServiceMessage,
    buildExpiredSessionMessage
}
