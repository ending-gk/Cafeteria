const express = require('express');
const router = express.Router();
const guardarcadastro= require('../controller/guardar_cadastro');

router.post('/cadastro', (req, res, next) => {
    console.log('ROTA /CADASTRO FOI ACESSADA!');
    next();
}, guardarcadastro);

module.exports=router;