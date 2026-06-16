import { Router } from 'express';
import {
  getAllContacts, getContactById, createContact, updateContact, deleteContact,
  getAllNotes,    getNoteById,    createNote,    updateNote,    deleteNote,
} from './controllers';

const router = Router();

// TODO Week 3: Add auth middleware here — router.use(authMiddleware)

router.get('/contacts',        getAllContacts);
router.get('/contacts/:id',    getContactById);
router.post('/contacts',       createContact);
router.put('/contacts/:id',    updateContact);
router.delete('/contacts/:id', deleteContact);

router.get('/notes',        getAllNotes);
router.get('/notes/:id',    getNoteById);
router.post('/notes',       createNote);
router.put('/notes/:id',    updateNote);
router.delete('/notes/:id', deleteNote);

export default router;
