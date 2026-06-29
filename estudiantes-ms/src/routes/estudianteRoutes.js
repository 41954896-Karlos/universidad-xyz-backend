const express = require('express');
const EstudianteController = require('../controllers/estudianteController');
const router = express.Router();

// Rutas CRUD
router.get('/', EstudianteController.getAll);
router.get('/:id', EstudianteController.getById);
router.post('/', EstudianteController.create);
router.put('/:id', EstudianteController.update);
router.delete('/:id', EstudianteController.delete);

module.exports = router;