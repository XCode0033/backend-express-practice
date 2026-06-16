"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const controllers_1 = require("./controllers");
const router = (0, express_1.Router)();
// TODO Week 3: Add auth middleware here — router.use(authMiddleware)
router.get('/transactions', controllers_1.getAllTransactions);
router.get('/transactions/:id', controllers_1.getTransactionById);
router.post('/transactions', controllers_1.createTransaction);
router.put('/transactions/:id', controllers_1.updateTransaction);
router.delete('/transactions/:id', controllers_1.deleteTransaction);
router.get('/categories', controllers_1.getAllCategories);
router.get('/categories/:id', controllers_1.getCategoryById);
router.post('/categories', controllers_1.createCategory);
router.put('/categories/:id', controllers_1.updateCategory);
router.delete('/categories/:id', controllers_1.deleteCategory);
exports.default = router;
