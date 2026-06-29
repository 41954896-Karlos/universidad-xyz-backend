const request = require('supertest');
const app = require('../src/server');

describe('API de Estudiantes', () => {
    test('GET /api/estudiantes debería retornar 200', async () => {
        const response = await request(app).get('/api/estudiantes');
        expect(response.status).toBe(200);
    });
});