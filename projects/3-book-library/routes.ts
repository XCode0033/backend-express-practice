import { Router } from 'express';
import {
  getAllBooks,   getBookById,   createBook,   updateBook,   deleteBook,
  getAllAuthors, getAuthorById, createAuthor, updateAuthor, deleteAuthor,
} from './controllers';

const router = Router();

// TODO Week 3: Add auth middleware here — router.use(authMiddleware)

router.get('/books',        getAllBooks);
router.get('/books/:id',    getBookById);
router.post('/books',       createBook);
router.put('/books/:id',    updateBook);
router.delete('/books/:id', deleteBook);

router.get('/authors',        getAllAuthors);
router.get('/authors/:id',    getAuthorById);
router.post('/authors',       createAuthor);
router.put('/authors/:id',    updateAuthor);
router.delete('/authors/:id', deleteAuthor);

export default router;
