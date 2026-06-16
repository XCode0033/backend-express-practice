import { Router } from 'express';
import {
  getAllMovies,  getMovieById,  createMovie,  updateMovie,  deleteMovie,
  getAllReviews, getReviewById, createReview, updateReview, deleteReview,
} from './controllers';

const router = Router();

// TODO Week 3: Add auth middleware here — router.use(authMiddleware)

router.get('/movies',        getAllMovies);
router.get('/movies/:id',    getMovieById);
router.post('/movies',       createMovie);
router.put('/movies/:id',    updateMovie);
router.delete('/movies/:id', deleteMovie);

router.get('/reviews',        getAllReviews);
router.get('/reviews/:id',    getReviewById);
router.post('/reviews',       createReview);
router.put('/reviews/:id',    updateReview);
router.delete('/reviews/:id', deleteReview);

export default router;
