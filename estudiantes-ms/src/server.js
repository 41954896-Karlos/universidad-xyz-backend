require('dotenv').config();
const express = require('express');
const cors = require('cors');
const estudianteRoutes = require('./routes/estudianteRoutes');
require('./config/database'); // Conectar a BD

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

// Ruta de bienvenida
app.get('/', (req, res) => {
    res.json({ 
        servicio: 'Microservicio de Estudiantes',
        version: '1.0.0'
    });
});

// Rutas de estudiantes
app.use('/api/estudiantes', estudianteRoutes);

app.listen(PORT, () => {
    console.log(`🎓 Servicio de estudiantes corriendo en http://localhost:${PORT}`);
    console.log(`📚 Endpoint: http://localhost:${PORT}/api/estudiantes`);
});