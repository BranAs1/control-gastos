const db = require('../config/db');

const obtenerGastos = () => {
    return new Promise((resolve, reject) => {
        db.query('SELECT * FROM gastos ORDER BY fecha DESC', (error, results) => {
            if (error) reject(error);
            else resolve(results);
        });
    });
};

const crearGasto = (gasto) => {
    return new Promise((resolve, reject) => {
        const { nombre, monto, categoria, fecha } = gasto;

        const sql = `
            INSERT INTO gastos (nombre, monto, categoria, fecha)
            VALUES (?, ?, ?, ?)
        `;

        db.query(sql, [nombre, monto, categoria, fecha], (error, results) => {
            if (error) reject(error);
            else resolve(results);
        });
    });
};

const eliminarGasto = (id) => {
    return new Promise((resolve, reject) => {
        db.query('DELETE FROM gastos WHERE id_gasto = ?', [id], (error, results) => {
            if (error) reject(error);
            else resolve(results);
        });
    });
};

module.exports = {
    obtenerGastos,
    crearGasto,
    eliminarGasto
};