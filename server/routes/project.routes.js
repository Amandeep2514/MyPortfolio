import express from 'express';
import * as projects from '../controllers/project.controller.js';

const router = express.Router();

router.get('/', projects.findAll);
router.get('/:id', projects.findOne);
router.post('/', projects.create);
router.put('/:id', projects.update);
router.delete('/:id', projects.deleteProject);
router.delete('/', projects.deleteAll);

export default router;