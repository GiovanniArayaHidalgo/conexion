const express = require('express');
const sql = require('mssql');
const path = require('path');
const app = express();
const port = 3000;

// Configuración de la conexión a SQL Server
const dbConfig = {
    user: 'Giovanni', // Reemplaza con tu usuario de SQL Server
    password: 'Giovanni', // Reemplaza con tu contraseña
    server: 'DESKTOP-8QRANRU', // O el nombre/IP de tu servidor SQL
    database: 'AgenciaViajes',
    options: {
        encrypt: true, // Usa 'true' si usas Azure o SSL
        trustServerCertificate: true // Para conexiones locales
    }
};

// Middleware para servir archivos estáticos (HTML, CSS, JS) desde la carpeta 'public'
app.use(express.static(path.join(__dirname, '..', 'public')));

// Ruta para obtener la lista de usuarios
app.get('/api/Usuarios', async (req, res) => {
    try {
        let pool = await sql.connect(dbConfig);
        let result = await pool.request().query('SELECT UsuarioID, NombreUsuario, Nombre, Apellido, Email, Rol, Estado FROM dbo.Usuarios');
        res.json(result.recordset);
    } catch (err) {
        console.error('Error al conectar o consultar la base de datos:', err);
        res.status(500).send('Error interno del servidor.');
    } finally {
        // Asegúrate de cerrar la conexión
        sql.close();
    }
});

// Iniciar el servidor
app.listen(port, () => {
    console.log(`Servidor corriendo en http://localhost:${port}`);
});