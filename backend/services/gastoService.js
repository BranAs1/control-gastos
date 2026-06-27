const gastoRepository = require('../repositories/gastoRepository');

const obtenerGastos = async () => {
    return await gastoRepository.obtenerGastos();
};

const crearGasto = async (gasto) => {

    if (!gasto.nombre || gasto.nombre.trim() === '') {
        throw new Error('El nombre del gasto es obligatorio');
    }

    if (!gasto.monto || gasto.monto <= 0) {
        throw new Error('El monto debe ser mayor a cero');
    }

    if (!gasto.categoria || gasto.categoria.trim() === '') {
        throw new Error('La categoría es obligatoria');
    }

    if (!gasto.fecha) {
        throw new Error('La fecha es obligatoria');
    }

    return await gastoRepository.crearGasto(gasto);
};

const eliminarGasto = async (id) => {
    return await gastoRepository.eliminarGasto(id);
};

module.exports = {
    obtenerGastos,
    crearGasto,
    eliminarGasto
};