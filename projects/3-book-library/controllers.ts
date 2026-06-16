import { Request, Response } from 'express';
import { createStore, BaseRecord } from '../../src/shared/db';

// TODO Week 1: Add try-catch to every controller
// TODO Week 2: Add input validation
// TODO Week 3: Add authentication checks

type ReadingStatus = 'want-to-read' | 'reading' | 'read';

interface Book extends BaseRecord {
  title: string;
  genre: string;
  totalPages: number;
  status: ReadingStatus;
}

interface Author extends BaseRecord {
  name: string;
  nationality: string;
}

const books   = createStore<Book>('bl_books');
const authors = createStore<Author>('bl_authors');

// --- BOOKS ---

export const getAllBooks = async (_req: Request, res: Response): Promise<void> => {
  res.json(books.getAll());
};

export const getBookById = async (req: Request, res: Response): Promise<void> => {
  res.json(books.getById(req.params.id));
};

export const createBook = async (req: Request, res: Response): Promise<void> => {
  const { title, genre, totalPages, status } = req.body as Book;
  res.json(books.insert({ title, genre, totalPages, status }));
};

export const updateBook = async (req: Request, res: Response): Promise<void> => {
  const { title, genre, totalPages, status } = req.body as Partial<Book>;
  res.json(books.update(req.params.id, { title, genre, totalPages, status }));
};

export const deleteBook = async (req: Request, res: Response): Promise<void> => {
  res.json(books.delete(req.params.id));
};

// --- AUTHORS ---

export const getAllAuthors = async (_req: Request, res: Response): Promise<void> => {
  res.json(authors.getAll());
};

export const getAuthorById = async (req: Request, res: Response): Promise<void> => {
  res.json(authors.getById(req.params.id));
};

export const createAuthor = async (req: Request, res: Response): Promise<void> => {
  const { name, nationality } = req.body as Author;
  res.json(authors.insert({ name, nationality }));
};

export const updateAuthor = async (req: Request, res: Response): Promise<void> => {
  const { name, nationality } = req.body as Partial<Author>;
  res.json(authors.update(req.params.id, { name, nationality }));
};

export const deleteAuthor = async (req: Request, res: Response): Promise<void> => {
  res.json(authors.delete(req.params.id));
};
