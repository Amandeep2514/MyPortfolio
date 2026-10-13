import express from 'express';
import * as users from '../controllers/user.controller.js';

const router = express.Router();

router.get('/', users.findAll);
router.get('/:id', users.findOne);
router.post('/', users.create);
router.put('/:id', users.update);
router.delete('/:id', users.deleteUser);
router.delete('/', users.deleteAll);

export default router;