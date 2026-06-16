"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const controllers_1 = require("./controllers");
const router = (0, express_1.Router)();
// TODO Week 3: Add auth middleware here — router.use(authMiddleware)
router.get('/books', controllers_1.getAllBooks);
router.get('/books/:id', controllers_1.getBookById);
router.post('/books', controllers_1.createBook);
router.put('/books/:id', controllers_1.updateBook);
router.delete('/books/:id', controllers_1.deleteBook);
router.get('/authors', controllers_1.getAllAuthors);
router.get('/authors/:id', controllers_1.getAuthorById);
router.post('/authors', controllers_1.createAuthor);
router.put('/authors/:id', controllers_1.updateAuthor);
router.delete('/authors/:id', controllers_1.deleteAuthor);
exports.default = router;
