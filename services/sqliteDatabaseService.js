const logger = require('log4js').getLogger('app');
const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function insertMovie(movie) {
    const createdMovie = await prisma.goldenraspberryaward.create({
        data: movie,
    });
    logger.info('New movie created:', createdMovie);
}

async function insertMovieBatch(data) {
    const rows = await prisma.goldenraspberryaward.createMany({
        data: data
    });
    logger.info(`New movies created: ${rows.count}`);
}

async function getWinnerMovies() {
    const movies = await prisma.goldenraspberryaward.findMany({
        where: {
            winner: true
        }
    });
    return movies;
}

async function getProducerYears() {
    const movies = await prisma.goldenraspberryaward.groupBy({
        by: ['producers', 'year'],
        where: {
            winner: true
        },
        orderBy: [
            { producers: 'asc' },
            { year: 'asc' }
        ],
    });
    return movies;
}

async function getMovies() {
    const movies = await prisma.goldenraspberryaward.findMany();

    return movies;
}

module.exports = {
    insertMovie,
    insertMovieBatch,
    getWinnerMovies,
    getProducerYears,
    getMovies
}