const { configuration } = require('../services/configurationService');
const appEnv = require('cfenv').getAppEnv();
const vcapEnv = appEnv.isLocal ? require('~/config/VCAP_LOCAL') : JSON.parse(process.env.VCAP_SERVICES);
const cloudantAPI = require('@cloudant/cloudant');
const prodDatabase = (vcapEnv.cloudantNoSQLDB[0].name !== configuration().developmentDatabase)
        ? vcapEnv.cloudantNoSQLDB[0] : vcapEnv.cloudantNoSQLDB[1];
const devDatabase = (vcapEnv.cloudantNoSQLDB[0].name === configuration().developmentDatabase)
        ? vcapEnv.cloudantNoSQLDB[0] : vcapEnv.cloudantNoSQLDB[1];

const database = Object.freeze({
    PRODUCTION: 'production',
    DEVELOPMENT: 'development'
});

const schema = Object.freeze({
    DIALOGS: 'dialogs',
    ERRORS: 'errors',
    ALERTS: 'alerts',
    AUDIT: 'audit',
    FEEDBACK: 'feedback',
    COUNTERS: 'counters'
});

const queryOperations = Object.freeze({
    EQUALS: '$eq',
    NOT_EQUALS: '$ne',
    LESS_THAN: '$lt',
    LESS_THAN_EQUAL: '$lte',
    GREATER_THAN: '$gt',
    GREATER_THAN_equal: '$gte'
});

const cloudantDB = {
    [database.DEVELOPMENT]: {
        [schema.DIALOGS]: cloudantAPI(devDatabase.credentials).db.use(schema.DIALOGS),
        [schema.ERRORS]: cloudantAPI(devDatabase.credentials).db.use(schema.ERRORS),
        [schema.ALERTS]: cloudantAPI(devDatabase.credentials).db.use(schema.ALERTS),
        [schema.AUDIT]: cloudantAPI(devDatabase.credentials).db.use(schema.AUDIT),
        [schema.FEEDBACK]: cloudantAPI(devDatabase.credentials).db.use(schema.FEEDBACK),
        [schema.COUNTERS]: cloudantAPI(devDatabase.credentials).db.use(schema.COUNTERS)
    },
    [database.PRODUCTION]: {
        [schema.DIALOGS]: cloudantAPI(prodDatabase.credentials).db.use(schema.DIALOGS),
        [schema.ERRORS]: cloudantAPI(prodDatabase.credentials).db.use(schema.ERRORS),
        [schema.ALERTS]: cloudantAPI(prodDatabase.credentials).db.use(schema.ALERTS),
        [schema.AUDIT]: cloudantAPI(prodDatabase.credentials).db.use(schema.AUDIT),
        [schema.FEEDBACK]: cloudantAPI(prodDatabase.credentials).db.use(schema.FEEDBACK),
        [schema.COUNTERS]: cloudantAPI(prodDatabase.credentials).db.use(schema.COUNTERS)
    }
};

var getConnection = function(database, schema) {
    if (!database) {
        return cloudantDB[this.database.DEVELOPMENT][schema];
    } else {
        return cloudantDB[database][schema];
    }
}

module.exports = {
    schema: schema,
    database: database,
    getConnection: getConnection,
    queryOperations: queryOperations
}


