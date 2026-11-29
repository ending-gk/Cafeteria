
const express = require('express');
const router = express.Router();

const db = require('../config/database');

router.get('/clientes/:id', (req, res) => {
    const id = req.params.id;

    const sql = 'SELECT id, nome, email, telefone FROM clientes WHERE id = ?';

    db.get(sql, [id], (erro, cliente) => {
        if (erro) {
            console.error(erro.message);

            return res.status(500).json({
                mensagem: 'Erro ao buscar cliente.'
            });
        }

        if (!cliente) {
            return res.status(404).json({
                mensagem: 'Cliente não encontrado.'
            });
        }

        res.json(cliente);
    });
});

router.put('/clientes/:id', (req, res) => {
    const id = req.params.id;
    const { nome } = req.body;

    if (!nome || nome.trim() === '') {
        return res.status(400).json({
            mensagem: 'Digite um nome válido.'
        });
    }

    const sql = 'UPDATE clientes SET nome = ? WHERE id = ?';

    db.run(sql, [nome.trim(), id], function (erro) {
        if (erro) {
            console.error(erro.message);

            return res.status(500).json({
                mensagem: 'Erro ao atualizar nome.'
            });
        }

        if (this.changes === 0) {
            return res.status(404).json({
                mensagem: 'Cliente não encontrado.'
            });
        }

        res.json({
            mensagem: 'Nome atualizado com sucesso!'
        });
    });
});

module.exports = router;
