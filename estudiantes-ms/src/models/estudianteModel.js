const connection = require('../config/database');

class EstudianteModel {
    // Obtener todos los estudiantes
    static getAll(callback) {
        connection.query('SELECT * FROM estudiantes ORDER BY id', callback);
    }

    // Obtener estudiante por ID
    static getById(id, callback) {
        connection.query('SELECT * FROM estudiantes WHERE id = ?', [id], callback);
    }

    // Crear un estudiante
    static create(data, callback) {
        const { codigo, nombres, apellidos, correo, carrera } = data;
        connection.query(
            'INSERT INTO estudiantes (codigo, nombres, apellidos, correo, carrera) VALUES (?, ?, ?, ?, ?)',
            [codigo, nombres, apellidos, correo, carrera],
            callback
        );
    }

    // Actualizar un estudiante
    static update(id, data, callback) {
        const { nombres, apellidos, correo, carrera } = data;
        connection.query(
            'UPDATE estudiantes SET nombres = ?, apellidos = ?, correo = ?, carrera = ? WHERE id = ?',
            [nombres, apellidos, correo, carrera, id],
            callback
        );
    }

    // Eliminar un estudiante
    static delete(id, callback) {
        connection.query('DELETE FROM estudiantes WHERE id = ?', [id], callback);
    }
}

module.exports = EstudianteModel;