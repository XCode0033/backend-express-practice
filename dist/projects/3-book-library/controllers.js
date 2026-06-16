"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteAuthor = exports.updateAuthor = exports.createAuthor = exports.getAuthorById = exports.getAllAuthors = exports.deleteBook = exports.updateBook = exports.createBook = exports.getBookById = exports.getAllBooks = void 0;
const db_1 = require("../../src/shared/db");
const books = (0, db_1.createStore)('bl_books');
const authors = (0, db_1.createStore)('bl_authors');
// --- BOOKS ---
const getAllBooks = async (_req, res) => {
    res.json(books.getAll());
};
exports.getAllBooks = getAllBooks;
const getBookById = async (req, res) => {
    res.json(books.getById(req.params.id));
};
exports.getBookById = getBookById;
const createBook = async (req, res) => {
    const { title, genre, totalPages, status } = req.body;
    res.json(books.insert({ title, genre, totalPages, status }));
};
exports.createBook = createBook;
const updateBook = async (req, res) => {
    const { title, genre, totalPages, status } = req.body;
    res.json(books.update(req.params.id, { title, genre, totalPages, status }));
};
exports.updateBook = updateBook;
const deleteBook = async (req, res) => {
    res.json(books.delete(req.params.id));
};
exports.deleteBook = deleteBook;
// --- AUTHORS ---
const getAllAuthors = async (_req, res) => {
    res.json(authors.getAll());
};
exports.getAllAuthors = getAllAuthors;
const getAuthorById = async (req, res) => {
    res.json(authors.getById(req.params.id));
};
exports.getAuthorById = getAuthorById;
const createAuthor = async (req, res) => {
    const { name, nationality } = req.body;
    res.json(authors.insert({ name, nationality }));
};
exports.createAuthor = createAuthor;
const updateAuthor = async (req, res) => {
    const { name, nationality } = req.body;
    res.json(authors.update(req.params.id, { name, nationality }));
};
exports.updateAuthor = updateAuthor;
const deleteAuthor = async (req, res) => {
    res.json(authors.delete(req.params.id));
};
exports.deleteAuthor = deleteAuthor;
