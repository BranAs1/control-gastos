const mysql = require('mysql2');

const connection = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '',
    database: 'control_gastos',
    port: 3306
});

connection.connect((error) => {
    if (error) {
        console.error('Error al conectar con la base de datos:', error);
        return;
    }

    console.log('Conectado a la base de datos control_gastos');
});

module.exports = connection;