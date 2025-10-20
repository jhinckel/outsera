var worstMovieController = require('../controllers/app/worstMovieController');
var express = require('express');
var router = express.Router();
const path = require('path');

router.get('/indicados', async function(req, res) {
    const movies = await worstMovieController.getGoldenRaspberryAwardsMovies()

    res.status(200).json(movies);
});

router.get('/vencedores', async function(req, res) {
    const movies = await worstMovieController.getGoldenRaspberryAwardsWinnerMovies();
    
    res.status(200).json(movies);
});

router.get('/worst-better-winner-interval', async function(req, res) {
    const movies = await worstMovieController.getWorstAndBetterProducers();
    
    res.status(200).json(movies);
});

module.exports = router;
