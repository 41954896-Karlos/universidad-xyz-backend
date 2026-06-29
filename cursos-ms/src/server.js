require('dotenv').config();
const express = require('express');
const cors = require('cors');
const cursoRoutes = require('./routes/cursoRoutes');
require('./config/database');

const app = express();
const PORT = process.env.PORT || 3002;

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
    res.json({ 
        servicio: 'Microservicio de Cursos',
        version: '1.0.0'
    });
});

app.use('/api/cursos', cursoRoutes);

app.listen(PORT, () => {
    console.log(`📖 Servicio de cursos corriendo en http://localhost:${PORT}`);
});