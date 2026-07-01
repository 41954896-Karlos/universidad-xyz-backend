const express = require('express');
const CursoController = require('../controllers/cursoController');
const router = express.Router();

router.get('/', CursoController.getAll);

router.get('/:id', CursoController.getById);
router.post('/', CursoController.create);
router.put('/:id', CursoController.update);
router.delete('/:id', CursoController.delete);

module.exports = router;