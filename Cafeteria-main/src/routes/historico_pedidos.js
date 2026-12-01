const express = require('express');
const router = express.Router();

const { listarPedidos, pesquisarPedidos, deletarPedido } = require('../controller/historico_pedidos');

router.get('/historico_pedidos', listarPedidos);
router.get('/pesquisar_pedidos', pesquisarPedidos);
router.delete('/pedidos/:id', deletarPedido);

module.exports = router;

