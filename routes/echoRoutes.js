var express = require('express');
var router = express.Router();
const path = require('path');

router.get('/', function(req, res) {
    let echoFile = path.resolve(__dirname + '/../public/echo.txt');

    res.sendFile(echoFile);
});

module.exports = router;
