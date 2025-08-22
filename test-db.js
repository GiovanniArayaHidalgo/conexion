const sql = require('mssql');

const dbConfig = {
    user: 'Giovanni',
    password: 'Giovanni',
    server: 'localhost',
    database: 'AgenciaViajes',
    options: {
        encrypt: true,
        trustServerCertificate: true
    }
};

async function testConnection() {
    try {
        let pool = await sql.connect(dbConfig);
        console.log('Conexión exitosa a la base de datos');
        let result = await pool.request().query('SELECT * FROM dbo.Clientes');
        console.log(result.recordset);
    } catch (err) {
        console.error('Error al conectar:', err);
    }
}

testConnection();