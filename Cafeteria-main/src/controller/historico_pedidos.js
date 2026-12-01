const db = require('../config/database');
const listarPedidos = (req, res) => {
    db.all(`
    SELECT pedidos.*, clientes.nome AS nome_cliente
    FROM pedidos
    INNER JOIN clientes ON pedidos.cliente_id = clientes.id
    ORDER BY pedidos.id DESC
    LIMIT 5
`, (erro, pedidos) => {
        if (erro) {
    return res.status(500).send('Erro ao buscar pedidos.');
}
res.render('historico_pedidos', { pedidos: pedidos });
});

};

const pesquisarPedidos = (req, res) => {
    const termo = req.query.termo;
    db.all(`
    SELECT pedidos.*, clientes.nome AS nome_cliente
    FROM pedidos
    INNER JOIN clientes ON pedidos.cliente_id = clientes.id
    WHERE CAST(pedidos.id AS TEXT) LIKE ?
    OR clientes.nome LIKE ?
    ORDER BY pedidos.id DESC
LIMIT CASE WHEN ? = '' THEN 5 ELSE -1 END
`, [`%${termo}%`, `%${termo}%`, termo], (erro, pedidos) => {
    if (erro) {
        return res.status(500).json({ erro: 'Erro ao pesquisar pedidos.' });
    }

    res.json(pedidos);
});
};

const deletarPedido = (req, res) => {
    const id = req.params.id;

    db.run('BEGIN TRANSACTION', (erro) => {
        if (erro) {
            return res.status(500).json({ erro: 'Erro ao iniciar exclusão.' });
        }

        db.run('DELETE FROM itens_pedido WHERE pedido_id = ?', [id], (erro) => {
            if (erro) {
                return db.run('ROLLBACK', () => {
                    res.status(500).json({ erro: 'Erro ao excluir itens do pedido.' });
                });
            }

            db.run('DELETE FROM pedidos WHERE id = ?', [id], (erro) => {
                if (erro) {
                    return db.run('ROLLBACK', () => {
                        res.status(500).json({ erro: 'Erro ao excluir pedido.' });
                    });
                }

                db.run('COMMIT', (erro) => {
                    if (erro) {
                        return db.run('ROLLBACK', () => {
                            res.status(500).json({ erro: 'Erro ao finalizar exclusão.' });
                        });
                    }

                    res.json({ mensagem: 'Pedido excluído com sucesso.' });
                });
            });
        });
    });
};

module.exports = { listarPedidos, pesquisarPedidos,deletarPedido };
