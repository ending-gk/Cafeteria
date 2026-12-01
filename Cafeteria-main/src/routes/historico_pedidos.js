const express = require('express');
const router = express.Router();
const { listarPedidos, pesquisarPedidos } = require('../controller/historico_pedidos');
router.get('/historico_pedidos', listarPedidos);
router.get('/pesquisar_pedidos', pesquisarPedidos);

module.exports = { listarPedidos, pesquisarPedidos };

module.exports = router;