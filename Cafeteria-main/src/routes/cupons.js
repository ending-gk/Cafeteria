const express = require('express');
const router = express.Router();

const buscarCuponsUtilizados = require('../controller/buscar_cupons_utilizados');

router.get('/cupons/:clienteId', buscarCuponsUtilizados);

module.exports = router;