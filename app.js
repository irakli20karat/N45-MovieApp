const db = require('./src/db');
const express = require('express');
const bodyParser = require('body-parser');
const { addMovies, getMovies, updateMovies, deleteMovies } = require('./src/controllers');
const app = express();

const PORT = 3000;
const URI = 'mongodb://localhost:27017/ika_movieapp';

db(URI);

app.use(bodyParser.json());

app.get('/api/movies', getMovies);

app.post('/api/movies', addMovies);

app.patch('/api/movies/:id', updateMovies);

app.delete('/api/movies/:id', deleteMovies);

app.listen(PORT, () => {
    console.log('Running on port', PORT);
});