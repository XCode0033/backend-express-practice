"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteCategory = exports.updateCategory = exports.createCategory = exports.getCategoryById = exports.getAllCategories = exports.deleteTransaction = exports.updateTransaction = exports.createTransaction = exports.getTransactionById = exports.getAllTransactions = void 0;
const db_1 = require("../../src/shared/db");
const transactions = (0, db_1.createStore)('ft_transactions');
const categories = (0, db_1.createStore)('ft_categories');
// --- TRANSACTIONS ---
const getAllTransactions = async (_req, res) => {
    res.json(transactions.getAll());
};
exports.getAllTransactions = getAllTransactions;
const getTransactionById = async (req, res) => {
    res.json(transactions.getById(req.params.id));
};
exports.getTransactionById = getTransactionById;
const createTransaction = async (req, res) => {
    const { description, amount, category } = req.body;
    res.json(transactions.insert({ description, amount, category }));
};
exports.createTransaction = createTransaction;
const updateTransaction = async (req, res) => {
    const { description, amount, category } = req.body;
    res.json(transactions.update(req.params.id, { description, amount, category }));
};
exports.updateTransaction = updateTransaction;
const deleteTransaction = async (req, res) => {
    res.json(transactions.delete(req.params.id));
};
exports.deleteTransaction = deleteTransaction;
// --- CATEGORIES ---
const getAllCategories = async (_req, res) => {
    res.json(categories.getAll());
};
exports.getAllCategories = getAllCategories;
const getCategoryById = async (req, res) => {
    res.json(categories.getById(req.params.id));
};
exports.getCategoryById = getCategoryById;
const createCategory = async (req, res) => {
    const { name, budget } = req.body;
    res.json(categories.insert({ name, budget }));
};
exports.createCategory = createCategory;
const updateCategory = async (req, res) => {
    const { name, budget } = req.body;
    res.json(categories.update(req.params.id, { name, budget }));
};
exports.updateCategory = updateCategory;
const deleteCategory = async (req, res) => {
    res.json(categories.delete(req.params.id));
};
exports.deleteCategory = deleteCategory;
