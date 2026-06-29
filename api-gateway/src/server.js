const express = require('express');
const cors = require('cors');
const { createProxyMiddleware } = require('http-proxy-middleware');

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

// Proxy al servicio de estudiantes
app.use('/api/estudiantes', createProxyMiddleware({
    target: 'http://localhost:3001',
    changeOrigin: true
}));

// Proxy al servicio de cursos
app.use('/api/cursos', createProxyMiddleware({
    target: 'http://localhost:3002',
    changeOrigin: true
}));

app.get('/', (req, res) => {
    res.json({
        mensaje: 'API Gateway - Universidad XYZ',
        servicios: {
            estudiantes: 'http://localhost:3001/api/estudiantes',
            cursos: 'http://localhost:3002/api/cursos'
        }
    });
});

app.listen(PORT, () => {
    console.log(`🚪 API Gateway corriendo en http://localhost:${PORT}`);
    console.log(`📚 Estudiantes: http://localhost:${PORT}/api/estudiantes`);
    console.log(`📖 Cursos: http://localhost:${PORT}/api/cursos`);
});