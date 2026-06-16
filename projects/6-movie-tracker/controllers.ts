import { Request, Response } from 'express';
import { createStore, BaseRecord } from '../../src/shared/db';

// TODO Week 1: Add try-catch to every controller
// TODO Week 2: Add input validation
// TODO Week 3: Add authentication checks

type WatchStatus = 'want-to-watch' | 'watching' | 'watched';

interface Movie extends BaseRecord {
  title: string;
  genre: string;
  year: number;
  status: WatchStatus;
  rating: number;
}

interface Review extends BaseRecord {
  movieId: number;
  body: string;
  rating: number;
}

const movies  = createStore<Movie>('mt_movies');
const reviews = createStore<Review>('mt_reviews');

// --- MOVIES ---

export const getAllMovies = async (_req: Request, res: Response): Promise<void> => {
  res.json(movies.getAll());
};

export const getMovieById = async (req: Request, res: Response): Promise<void> => {
  res.json(movies.getById(req.params.id));
};

export const createMovie = async (req: Request, res: Response): Promise<void> => {
  const { title, genre, year, status, rating } = req.body as Movie;
  res.json(movies.insert({ title, genre, year, status, rating }));
};

export const updateMovie = async (req: Request, res: Response): Promise<void> => {
  const { title, genre, year, status, rating } = req.body as Partial<Movie>;
  res.json(movies.update(req.params.id, { title, genre, year, status, rating }));
};

export const deleteMovie = async (req: Request, res: Response): Promise<void> => {
  res.json(movies.delete(req.params.id));
};

// --- REVIEWS ---

export const getAllReviews = async (_req: Request, res: Response): Promise<void> => {
  res.json(reviews.getAll());
};

export const getReviewById = async (req: Request, res: Response): Promise<void> => {
  res.json(reviews.getById(req.params.id));
};

export const createReview = async (req: Request, res: Response): Promise<void> => {
  const { movieId, body, rating } = req.body as Review;
  res.json(reviews.insert({ movieId, body, rating }));
};

export const updateReview = async (req: Request, res: Response): Promise<void> => {
  const { body, rating } = req.body as Partial<Review>;
  res.json(reviews.update(req.params.id, { body, rating }));
};

export const deleteReview = async (req: Request, res: Response): Promise<void> => {
  res.json(reviews.delete(req.params.id));
};
