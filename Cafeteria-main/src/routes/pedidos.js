const express = require('express');
const router = express.Router();

const guardarpedido = require('../controller/guardar_pedido');

router.post('/pedidos', guardarpedido);

module.exports = router;