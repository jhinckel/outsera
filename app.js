const extensions = require('./extensions/index');
const { configuration } = require('./services/configurationService');
const echoRoutes = require('./routes/echoRoutes');
const goldenRaspberryAwardsRoutes = require('./routes/goldenRaspberryAwardsRoutes');
const express = require('express');
const appEnv = require('cfenv').getAppEnv();;
const bodyParser = require('body-parser');
const cors = require('cors');
const app = express();
const path = require('path');
const engines = require('consolidate');
const logger = require('log4js').getLogger("app");
const errorHandlerService = require('./services/errorHandlerService');
const loggerService = require('./services/loggerService');
const handlebarsExtensions = require('./extensions/handlebars.extends');
const hbs = require('express-handlebars').create(handlebarsExtensions);
const insertData = require('./routines/insertMovies.js');

// serve the files out of ./public as our main files
app.use('/public', express.static('public'));
app.engine('html', engines.handlebars);
app.engine('handlebars', hbs.engine);
app.set('views', path.join(__dirname, '/public'));
app.set('view engine', 'html');

app.use(cors());
app.use(function(req, res, next) {
  res.header('Access-Control-Allow-Origin', '*');
  res.header('Access-Control-Allow-Headers', 'Origin, X-Requested-With, Content-Type, Accept');
  next();
});
app.use(bodyParser.urlencoded({ extended: false }));
app.use(errorHandlerService.onError);

// Add app routes
app.use('/echo', echoRoutes);
app.use('/golden-raspberry-awards', goldenRaspberryAwardsRoutes);

// Add app system log
loggerService.setup();

insertData.insertMovies();

// get the app environment from Cloud Foundry
var port = appEnv.isLocal ? configuration().localRunningPort : appEnv.port;
var url = appEnv.isLocal ? appEnv.url.replace(appEnv.port, configuration().localRunningPort) : appEnv.url;

// start server on the specified port and binding host
app.listen(port, '0.0.0.0', function() {
  logger.info(`server starting on ${url}`);
  console.log(`server starting on ${url}`);
});
