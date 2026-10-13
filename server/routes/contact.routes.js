import express from 'express';
import * as contacts from '../controllers/contact.controller.js';

const router = express.Router();

router.get('/', contacts.findAll);
router.get('/:id', contacts.findOne);
router.post('/', contacts.create);
router.put('/:id', contacts.update);
router.delete('/:id', contacts.deleteContact);
router.delete('/', contacts.deleteAll);

export default router;