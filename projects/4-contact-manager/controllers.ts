import { Request, Response } from 'express';
import { createStore, BaseRecord } from '../../src/shared/db';

// TODO Week 1: Add try-catch to every controller
// TODO Week 2: Add input validation
// TODO Week 3: Add authentication checks

interface Contact extends BaseRecord {
  name: string;
  email: string;
  phone: string;
  city: string;
}

interface Note extends BaseRecord {
  contactId: number;
  body: string;
}

const contacts = createStore<Contact>('cm_contacts');
const notes    = createStore<Note>('cm_notes');

// --- CONTACTS ---

export const getAllContacts = async (_req: Request, res: Response): Promise<void> => {
  res.json(contacts.getAll());
};

export const getContactById = async (req: Request, res: Response): Promise<void> => {
  res.json(contacts.getById(req.params.id));
};

export const createContact = async (req: Request, res: Response): Promise<void> => {
  const { name, email, phone, city } = req.body as Contact;
  res.json(contacts.insert({ name, email, phone, city }));
};

export const updateContact = async (req: Request, res: Response): Promise<void> => {
  const { name, email, phone, city } = req.body as Partial<Contact>;
  res.json(contacts.update(req.params.id, { name, email, phone, city }));
};

export const deleteContact = async (req: Request, res: Response): Promise<void> => {
  res.json(contacts.delete(req.params.id));
};

// --- NOTES ---

export const getAllNotes = async (_req: Request, res: Response): Promise<void> => {
  res.json(notes.getAll());
};

export const getNoteById = async (req: Request, res: Response): Promise<void> => {
  res.json(notes.getById(req.params.id));
};

export const createNote = async (req: Request, res: Response): Promise<void> => {
  const { contactId, body } = req.body as Note;
  res.json(notes.insert({ contactId, body }));
};

export const updateNote = async (req: Request, res: Response): Promise<void> => {
  const { body } = req.body as Partial<Note>;
  res.json(notes.update(req.params.id, { body }));
};

export const deleteNote = async (req: Request, res: Response): Promise<void> => {
  res.json(notes.delete(req.params.id));
};
