"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteReview = exports.updateReview = exports.createReview = exports.getReviewById = exports.getAllReviews = exports.deleteMovie = exports.updateMovie = exports.createMovie = exports.getMovieById = exports.getAllMovies = void 0;
const db_1 = require("../../src/shared/db");
const movies = (0, db_1.createStore)('mt_movies');
const reviews = (0, db_1.createStore)('mt_reviews');
// --- MOVIES ---
const getAllMovies = async (_req, res) => {
    res.json(movies.getAll());
};
exports.getAllMovies = getAllMovies;
const getMovieById = async (req, res) => {
    res.json(movies.getById(req.params.id));
};
exports.getMovieById = getMovieById;
const createMovie = async (req, res) => {
    const { title, genre, year, status, rating } = req.body;
    res.json(movies.insert({ title, genre, year, status, rating }));
};
exports.createMovie = createMovie;
const updateMovie = async (req, res) => {
    const { title, genre, year, status, rating } = req.body;
    res.json(movies.update(req.params.id, { title, genre, year, status, rating }));
};
exports.updateMovie = updateMovie;
const deleteMovie = async (req, res) => {
    res.json(movies.delete(req.params.id));
};
exports.deleteMovie = deleteMovie;
// --- REVIEWS ---
const getAllReviews = async (_req, res) => {
    res.json(reviews.getAll());
};
exports.getAllReviews = getAllReviews;
const getReviewById = async (req, res) => {
    res.json(reviews.getById(req.params.id));
};
exports.getReviewById = getReviewById;
const createReview = async (req, res) => {
    const { movieId, body, rating } = req.body;
    res.json(reviews.insert({ movieId, body, rating }));
};
exports.createReview = createReview;
const updateReview = async (req, res) => {
    const { body, rating } = req.body;
    res.json(reviews.update(req.params.id, { body, rating }));
};
exports.updateReview = updateReview;
const deleteReview = async (req, res) => {
    res.json(reviews.delete(req.params.id));
};
exports.deleteReview = deleteReview;
