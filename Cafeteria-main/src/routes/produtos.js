console.log('gerenciamento.js foi executado');
const express = require('express');
const router = express.Router();
const db = require('../config/database');

router.get('/produtos', (req, res) => {
    db.all('SELECT * FROM produtos WHERE ativo = 1', (erro, produtos) => {
        if (erro) {
    return res.status(500).json({ mensagem: 'Erro ao buscar produtos.' });
}
res.status(200).json(produtos);
});

});

router.delete('/produtos/:id', (req, res) => {
    const id = req.params.id;

    db.run('UPDATE produtos SET ativo = 0 WHERE id = ?', [id], function(erro) {
        if (erro) {
            console.log(erro);
            return res.status(500).json({ mensagem: 'Erro ao excluir produto.' });
        }

        if (this.changes === 0) {
            return res.status(404).json({ mensagem: 'Produto não encontrado.' });
        }

        res.status(200).json({ mensagem: 'Produto excluído com sucesso!' });
    });
});

router.post('/produtos', (req, res) => {
    const produto = req.body;

    db.run(
        'INSERT INTO produtos (nome, descricao, preco, imagem) VALUES (?, ?, ?, ?)',
        [produto.nome, produto.descricao, produto.preco, produto.imagem],
        function(erro) {
            if (erro) {
                console.log(erro);
                return res.status(500).json({ mensagem: 'Erro ao cadastrar produto.' });
            }

            res.status(201).json({ mensagem: 'Produto cadastrado com sucesso!' });
        }
    );
});

module.exports = router;