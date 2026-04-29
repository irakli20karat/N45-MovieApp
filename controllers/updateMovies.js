const Movie = require('../models/movieModel');

const updateMovies = async (req, res) => {
    try {
        const movie = await Movie.findByIdAndUpdate(req.params.id, req.body, { returnDocument: 'after', runValidators: true });
        res.status(200).json(movie);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

module.exports = updateMovies;