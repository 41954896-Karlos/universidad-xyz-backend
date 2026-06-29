const EstudianteModel = require('../models/estudianteModel');

class EstudianteController {
    // Listar estudiantes
    static getAll(req, res) {
        EstudianteModel.getAll((error, results) => {
            if (error) {
                return res.status(500).json({ error: 'Error al obtener estudiantes' });
            }
            res.json(results);
        });
    }

    // Obtener un estudiante
    static getById(req, res) {
        const id = req.params.id;
        EstudianteModel.getById(id, (error, results) => {
            if (error) {
                return res.status(500).json({ error: 'Error al obtener estudiante' });
            }
            if (results.length === 0) {
                return res.status(404).json({ error: 'Estudiante no encontrado' });
            }
            res.json(results[0]);
        });
    }

    // Crear estudiante
    static create(req, res) {
        const { codigo, nombres, apellidos, correo, carrera } = req.body;
        
        // Validación simple
        if (!codigo || !nombres || !apellidos || !correo || !carrera) {
            return res.status(400).json({ error: 'Todos los campos son obligatorios' });
        }

        EstudianteModel.create(req.body, (error, result) => {
            if (error) {
                if (error.code === 'ER_DUP_ENTRY') {
                    return res.status(400).json({ error: 'El código o correo ya existe' });
                }
                return res.status(500).json({ error: 'Error al crear estudiante' });
            }
            res.status(201).json({ 
                mensaje: 'Estudiante creado exitosamente',
                id: result.insertId 
            });
        });
    }

    // Actualizar estudiante
    static update(req, res) {
        const id = req.params.id;
        const { nombres, apellidos, correo, carrera } = req.body;

        EstudianteModel.update(id, { nombres, apellidos, correo, carrera }, (error, result) => {
            if (error) {
                return res.status(500).json({ error: 'Error al actualizar estudiante' });
            }
            if (result.affectedRows === 0) {
                return res.status(404).json({ error: 'Estudiante no encontrado' });
            }
            res.json({ mensaje: 'Estudiante actualizado exitosamente' });
        });
    }

    // Eliminar estudiante
    static delete(req, res) {
        const id = req.params.id;
        EstudianteModel.delete(id, (error, result) => {
            if (error) {
                return res.status(500).json({ error: 'Error al eliminar estudiante' });
            }
            if (result.affectedRows === 0) {
                return res.status(404).json({ error: 'Estudiante no encontrado' });
            }
            res.json({ mensaje: 'Estudiante eliminado exitosamente' });
        });
    }
}

module.exports = EstudianteController;