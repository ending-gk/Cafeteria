const db = require('../config/database');

const buscarCuponsUtilizados = async (req, res) => {
    const clienteId = Number(req.params.clienteId);

    if (!Number.isInteger(clienteId) || clienteId <= 0) {
        return res.status(400).json({
            mensagem: 'Cliente inválido.'
        });
    }

    db.all(
        'SELECT cupom_nome FROM cupons_utilizados WHERE cliente_id = ?',
        [clienteId],
        (erro, resultados) => {
            if (erro) {
                console.error(erro.message);

                return res.status(500).json({
                    mensagem: 'Erro ao buscar cupons utilizados.'
                });
            }

            const cupons = resultados.map(item => item.cupom_nome);

            return res.status(200).json({ cupons });
        }
    );
};

module.exports = buscarCuponsUtilizados;