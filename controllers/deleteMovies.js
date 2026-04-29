const Movie = require('../models/movieModel');

const deleteMovies = async (req, res) => {
    try {
        const movie = await Movie.findByIdAndDelete(req.body.id);
        res.status(200).json(movie);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

module.exports = deleteMovies;