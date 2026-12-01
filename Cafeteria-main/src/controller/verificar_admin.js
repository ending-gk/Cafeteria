const db = require('../config/database');

const verificar_admin = (req, res) => {
    const codigo = req.body.codigo;

    db.get(
        'SELECT id FROM administradores WHERE codigo_admin = ?',
        [codigo],
        (erro, administrador) => {
            if (erro) {
                return res.status(500).json({ mensagem: 'Erro ao consultar o banco de dados.' });
            }

            if (!administrador) {
                return res.status(401).json({ mensagem: 'Código de administrador inválido.' });
            }

            res.status(200).json({ mensagem: 'Código válido!' });
        }
    );
};

module.exports = verificar_admin;