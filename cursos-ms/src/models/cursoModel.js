const connection = require('../config/database');

class CursoModel {
    static getAll(callback) {
        connection.query('SELECT * FROM cursos ORDER BY id', callback);
    }

    static getById(id, callback) {
        connection.query('SELECT * FROM cursos WHERE id = ?', [id], callback);
    }

    static create(data, callback) {
        const { codigo, nombre, creditos, docente } = data;
        connection.query(
            'INSERT INTO cursos (codigo, nombre, creditos, docente) VALUES (?, ?, ?, ?)',
            [codigo, nombre, creditos, docente],
            callback
        );
    }

    static update(id, data, callback) {
        const { nombre, creditos, docente } = data;
        connection.query(
            'UPDATE cursos SET nombre = ?, creditos = ?, docente = ? WHERE id = ?',
            [nombre, creditos, docente, id],
            callback
            
        );
    }

    static delete(id, callback) {
        connection.query('DELETE FROM cursos WHERE id = ?', [id], callback);
    }
}

module.exports = CursoModel;