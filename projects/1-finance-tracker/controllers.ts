import { Request, Response } from 'express';
import { createStore, BaseRecord } from '../../src/shared/db';

// TODO Week 1: Add try-catch to every controller
// TODO Week 2: Add input validation
// TODO Week 3: Add authentication checks

interface Transaction extends BaseRecord {
  description: string;
  amount: number;
  category: string;
}

interface Category extends BaseRecord {
  name: string;
  budget: number;
}

const transactions = createStore<Transaction>('ft_transactions');
const categories   = createStore<Category>('ft_categories');

// --- TRANSACTIONS ---

export const getAllTransactions = async (_req: Request, res: Response): Promise<void> => {
  res.json(transactions.getAll());
};

export const getTransactionById = async (req: Request, res: Response): Promise<void> => {
  res.json(transactions.getById(req.params.id));
};

export const createTransaction = async (req: Request, res: Response): Promise<void> => {
  const { description, amount, category } = req.body as Transaction;
  res.json(transactions.insert({ description, amount, category }));
};

export const updateTransaction = async (req: Request, res: Response): Promise<void> => {
  const { description, amount, category } = req.body as Partial<Transaction>;
  res.json(transactions.update(req.params.id, { description, amount, category }));
};

export const deleteTransaction = async (req: Request, res: Response): Promise<void> => {
  res.json(transactions.delete(req.params.id));
};

// --- CATEGORIES ---

export const getAllCategories = async (_req: Request, res: Response): Promise<void> => {
  res.json(categories.getAll());
};

export const getCategoryById = async (req: Request, res: Response): Promise<void> => {
  res.json(categories.getById(req.params.id));
};

export const createCategory = async (req: Request, res: Response): Promise<void> => {
  const { name, budget } = req.body as Category;
  res.json(categories.insert({ name, budget }));
};

export const updateCategory = async (req: Request, res: Response): Promise<void> => {
  const { name, budget } = req.body as Partial<Category>;
  res.json(categories.update(req.params.id, { name, budget }));
};

export const deleteCategory = async (req: Request, res: Response): Promise<void> => {
  res.json(categories.delete(req.params.id));
};
