var express = require('express');
var router = express.Router();

const TMDB_API_KEY = process.env.TMDB_API_KEY;
const apiUri = `https://api.themoviedb.org/3/discover/movie?api_key=${TMDB_API_KEY}`;

router.get('/movies', (req, res) => {
  // Request TMDB API for movies data
  fetch(encodeURI(apiUri))
    .then(response => response.json())
    .then(apiData => {
      if (apiData) {
        res.status(200).send({result: true, movies: apiData.results});
      }
    })
})

module.exports = router;
