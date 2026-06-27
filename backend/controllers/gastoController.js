const gastoService = require('../services/gastoService');

const obtenerGastos = async (req, res) => {
    try {
        const gastos = await gastoService.obtenerGastos();
        res.json(gastos);
    } catch (error) {
        res.status(500).json({ mensaje: error.message });
    }
};

const crearGasto = async (req, res) => {
    try {
        await gastoService.crearGasto(req.body);
        res.status(201).json({ mensaje: 'Gasto creado correctamente' });
    } catch (error) {
        res.status(400).json({ mensaje: error.message });
    }
};

const eliminarGasto = async (req, res) => {
    try {
        await gastoService.eliminarGasto(req.params.id);
        res.json({ mensaje: 'Gasto eliminado correctamente' });
    } catch (error) {
        res.status(500).json({ mensaje: error.message });
    }
};

module.exports = {
    obtenerGastos,
    crearGasto,
    eliminarGasto
};