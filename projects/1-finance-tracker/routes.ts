import { Router } from 'express';
import {
  getAllTransactions, getTransactionById, createTransaction, updateTransaction, deleteTransaction,
  getAllCategories,   getCategoryById,   createCategory,   updateCategory,   deleteCategory,
} from './controllers';

const router = Router();

// TODO Week 3: Add auth middleware here — router.use(authMiddleware)

router.get('/transactions',        getAllTransactions);
router.get('/transactions/:id',    getTransactionById);
router.post('/transactions',       createTransaction);
router.put('/transactions/:id',    updateTransaction);
router.delete('/transactions/:id', deleteTransaction);

router.get('/categories',        getAllCategories);
router.get('/categories/:id',    getCategoryById);
router.post('/categories',       createCategory);
router.put('/categories/:id',    updateCategory);
router.delete('/categories/:id', deleteCategory);

export default router;
