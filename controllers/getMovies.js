const Movie = require('../models/movieModel');

const getMovies = async (req, res) => {
    try {
        const movies = await Movie.find(req.body).select(['-_id', '-__v']);
        res.status(200).json(movies);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}

module.exports = getMovies;