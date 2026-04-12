import express from 'express';
import { protect } from '../middleware/auth.js';
import { summarizeText, getAllNotes, getNoteById, deleteNote } from '../controllers/notesController.js';

const router = express.Router();

// Protected routes
router.use(protect);
router.post('/summarize', summarizeText);
router.get('/', getAllNotes);
router.get('/:id', getNoteById);
router.delete('/:id', deleteNote);

export default router;