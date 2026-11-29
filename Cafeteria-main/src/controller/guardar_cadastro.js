
const db = require('../config/database');
const bcrypt = require('bcrypt');

console.log('ARQUIVO GUARDAR_CADASTRO FOI CARREGADO!');

const guardarcadastro = async (req, res) => {
    console.log('FUNÇÃO DE CADASTRO FOI CHAMADA!');
    try {
        console.log('ENTREI NO TRY DO CADASTRO!');
        const dadoscadastro = req.body;

        console.log('DADOS RECEBIDOS:', dadoscadastro);
        const senhaHash = await bcrypt.hash(dadoscadastro.senha, 10);

        const sql = 'INSERT INTO clientes (nome, email, telefone, senha) VALUES (?, ?, ?, ?)';

        const valores = [
            dadoscadastro.nome,
            dadoscadastro.email,
            dadoscadastro.telefone,
            senhaHash
        ];

        db.run(sql, valores, function (erro) {
            if (erro) {
                console.error(erro.message);

                if (erro.message.includes('UNIQUE constraint failed: clientes.telefone')) {
                    return res.status(400).json({
                        mensagem: 'Este número de telefone já está cadastrado!'
                    });
                }

                if (erro.message.includes('UNIQUE constraint failed: clientes.email')) {
                    return res.status(400).json({
                        mensagem: 'Este e-mail já está cadastrado!'
                    });
                }

                return res.status(500).json({
                    mensagem: 'Erro ao cadastrar cliente.'
                });
            }

            res.status(200).json({
                mensagem: 'Cadastro realizado com sucesso!',
                id: this.lastID
            });
        });

    } catch (erro) {
        console.error(erro.message);

        res.status(500).json({
            mensagem: 'Erro ao cadastrar cliente.'
        });
    }
};

module.exports = guardarcadastro;
