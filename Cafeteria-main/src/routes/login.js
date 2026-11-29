const express = require('express');
const router = express.Router();

const db = require('../config/database');
const bcrypt = require('bcrypt');

const fazerlogin = async (req, res) => {
    try {
        const { nome, senha } = req.body;

        if (!nome || !senha) {
            return res.status(400).json({
                mensagem: 'Preencha o nome e a senha.'
            });
        }

        const sql = 'SELECT * FROM clientes WHERE nome = ?';

        db.get(sql, [nome], async (erro, cliente) => {
            if (erro) {
                console.error(erro.message);

                return res.status(500).json({
                    mensagem: 'Erro ao realizar login.'
                });
            }

            if (!cliente) {
                return res.status(401).json({
                    mensagem: 'Nome ou senha incorretos.'
                });
            }

            const senhaCorreta = await bcrypt.compare(
                senha,
                cliente.senha
            );

            if (!senhaCorreta) {
                return res.status(401).json({
                    mensagem: 'Nome ou senha incorretos.'
                });
            }

            return res.status(200).json({
                mensagem: 'Login realizado com sucesso!',
                cliente: {
                    id: cliente.id,
                    nome: cliente.nome,
                    email: cliente.email,
                    telefone: cliente.telefone
                }
            });
        });

    } catch (erro) {
        console.error(erro.message);

        res.status(500).json({
            mensagem: 'Erro interno ao realizar login.'
        });
    }
};
router.post('/login', fazerlogin);

module.exports = router;

