"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const controllers_1 = require("./controllers");
const router = (0, express_1.Router)();
// TODO Week 3: Add auth middleware here — router.use(authMiddleware)
router.get('/contacts', controllers_1.getAllContacts);
router.get('/contacts/:id', controllers_1.getContactById);
router.post('/contacts', controllers_1.createContact);
router.put('/contacts/:id', controllers_1.updateContact);
router.delete('/contacts/:id', controllers_1.deleteContact);
router.get('/notes', controllers_1.getAllNotes);
router.get('/notes/:id', controllers_1.getNoteById);
router.post('/notes', controllers_1.createNote);
router.put('/notes/:id', controllers_1.updateNote);
router.delete('/notes/:id', controllers_1.deleteNote);
exports.default = router;
