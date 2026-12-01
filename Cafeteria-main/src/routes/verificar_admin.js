const express = require('express');
const router = express.Router();

const verificar_admin = require('../controller/verificar_admin');

router.post('/administradores/verificar', verificar_admin);

module.exports = router;