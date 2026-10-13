import express from 'express';
import * as qualifications from '../controllers/qualification.controller.js';

const router = express.Router();

router.get('/', qualifications.findAll);
router.get('/:id', qualifications.findOne);
router.post('/', qualifications.create);
router.put('/:id', qualifications.update);
router.delete('/:id', qualifications.deleteQualification);
router.delete('/', qualifications.deleteAll);

export default router;