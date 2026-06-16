"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteNote = exports.updateNote = exports.createNote = exports.getNoteById = exports.getAllNotes = exports.deleteContact = exports.updateContact = exports.createContact = exports.getContactById = exports.getAllContacts = void 0;
const db_1 = require("../../src/shared/db");
const contacts = (0, db_1.createStore)('cm_contacts');
const notes = (0, db_1.createStore)('cm_notes');
// --- CONTACTS ---
const getAllContacts = async (_req, res) => {
    res.json(contacts.getAll());
};
exports.getAllContacts = getAllContacts;
const getContactById = async (req, res) => {
    res.json(contacts.getById(req.params.id));
};
exports.getContactById = getContactById;
const createContact = async (req, res) => {
    const { name, email, phone, city } = req.body;
    res.json(contacts.insert({ name, email, phone, city }));
};
exports.createContact = createContact;
const updateContact = async (req, res) => {
    const { name, email, phone, city } = req.body;
    res.json(contacts.update(req.params.id, { name, email, phone, city }));
};
exports.updateContact = updateContact;
const deleteContact = async (req, res) => {
    res.json(contacts.delete(req.params.id));
};
exports.deleteContact = deleteContact;
// --- NOTES ---
const getAllNotes = async (_req, res) => {
    res.json(notes.getAll());
};
exports.getAllNotes = getAllNotes;
const getNoteById = async (req, res) => {
    res.json(notes.getById(req.params.id));
};
exports.getNoteById = getNoteById;
const createNote = async (req, res) => {
    const { contactId, body } = req.body;
    res.json(notes.insert({ contactId, body }));
};
exports.createNote = createNote;
const updateNote = async (req, res) => {
    const { body } = req.body;
    res.json(notes.update(req.params.id, { body }));
};
exports.updateNote = updateNote;
const deleteNote = async (req, res) => {
    res.json(notes.delete(req.params.id));
};
exports.deleteNote = deleteNote;
