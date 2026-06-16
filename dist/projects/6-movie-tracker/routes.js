"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const controllers_1 = require("./controllers");
const router = (0, express_1.Router)();
// TODO Week 3: Add auth middleware here — router.use(authMiddleware)
router.get('/movies', controllers_1.getAllMovies);
router.get('/movies/:id', controllers_1.getMovieById);
router.post('/movies', controllers_1.createMovie);
router.put('/movies/:id', controllers_1.updateMovie);
router.delete('/movies/:id', controllers_1.deleteMovie);
router.get('/reviews', controllers_1.getAllReviews);
router.get('/reviews/:id', controllers_1.getReviewById);
router.post('/reviews', controllers_1.createReview);
router.put('/reviews/:id', controllers_1.updateReview);
router.delete('/reviews/:id', controllers_1.deleteReview);
exports.default = router;
