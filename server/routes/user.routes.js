import express from 'express';
import * as users from '../controllers/user.controller.js';

const router = express.Router();

// Auth routes
router.post('/signup', users.signup);
router.post('/signin', users.signin);
router.get('/signout', users.signout);

// User routes
router.get('/', users.findAll);
router.get('/:id', users.findOne);
router.put('/:id', users.update);
router.delete('/:id', users.deleteUser);

export default router;