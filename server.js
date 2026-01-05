const express = require('express');
const path = require('path');
const app = express();
const PORT = 3000;

// Middleware para entender JSON
app.use(express.json());

// Servir archivos estáticos (HTML, CSS, TSX)
app.use(express.static(__dirname));

// Servir la carpeta de fotos específicamente
app.use('/photos', express.static(path.join(__dirname, 'photos')));

// Ruta para recibir los datos (Simulación)
app.post('/api/process', (req, res) => {
    console.log("Recibido:", req.body);
    res.json({ success: true, message: "Operación exitosa" });
});

app.listen(PORT, () => {
    console.log(`>>> Servidor Futurista iniciado en http://localhost:${PORT}`);
});