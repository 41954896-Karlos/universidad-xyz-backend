const CursoModel = require('../models/cursoModel');

class CursoController {
    static getAll(req, res) {
        CursoModel.getAll((error, results) => {
            if (error) {
                return res.status(500).json({ error: 'Error al obtener cursos' });
            }
            res.json(results);
        });
    }

    static getById(req, res) {
        const id = req.params.id;
        CursoModel.getById(id, (error, results) => {
            if (error) {
                return res.status(500).json({ error: 'Error al obtener curso' });
            }
            if (results.length === 0) {
                return res.status(404).json({ error: 'Curso no encontrado' });
            }
            res.json(results[0]);
        });
    }

    static create(req, res) {
        const { codigo, nombre, creditos, docente } = req.body;
        
        if (!codigo || !nombre || !creditos || !docente) {
            return res.status(400).json({ error: 'Todos los campos son obligatorios' });
        }

        CursoModel.create(req.body, (error, result) => {
            if (error) {
                if (error.code === 'ER_DUP_ENTRY') {
                    return res.status(400).json({ error: 'El código de curso ya existe' });
                }
                return res.status(500).json({ error: 'Error al crear curso' });
            }
            res.status(201).json({ 
                mensaje: 'Curso creado exitosamente',
                id: result.insertId 
            });
        });
    }

    static update(req, res) {
        const id = req.params.id;
        const { nombre, creditos, docente } = req.body;

        CursoModel.update(id, { nombre, creditos, docente }, (error, result) => {
            if (error) {
                return res.status(500).json({ error: 'Error al actualizar curso' });
            }
            if (result.affectedRows === 0) {
                return res.status(404).json({ error: 'Curso no encontrado' });
            }
            res.json({ mensaje: 'Curso actualizado exitosamente' });
        });
    }

    static delete(req, res) {
        const id = req.params.id;
        CursoModel.delete(id, (error, result) => {
            if (error) {
                return res.status(500).json({ error: 'Error al eliminar curso' });
            }
            if (result.affectedRows === 0) {
                return res.status(404).json({ error: 'Curso no encontrado' });
            }
            res.json({ mensaje: 'Curso eliminado exitosamente' });
        });
    }
}

module.exports = CursoController;