const express = require('express');
const router = express.Router();

const gastoController = require('../controllers/gastoController');

router.get('/', gastoController.obtenerGastos);

router.post('/', gastoController.crearGasto);

router.delete('/:id', gastoController.eliminarGasto);

module.exports = router;