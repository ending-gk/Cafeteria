
const db = require('../config/database');

const guardarpedido = (req, res) => {
    const dadospedido = req.body;

    const clienteId = Number(dadospedido.clienteId);
    const itens = dadospedido.itens;
    const cuponsUsados = dadospedido.cupons || [];

    // Conferir os dados recebidos
    if (
        !Number.isInteger(clienteId) ||
        clienteId <= 0 ||
        !Array.isArray(itens) ||
        itens.length === 0 ||
        !Array.isArray(cuponsUsados)
    ) {
        return res.status(400).json({
            mensagem: 'Dados do pedido inválidos.'
        });
    }

        const itensAgrupados = {};

for (const item of itens) {
    const nome = item.card_titulo;

    if (itensAgrupados[nome]) {
        itensAgrupados[nome]++;
    } else {
        itensAgrupados[nome] = 1;
    }
}

    // Preços cadastrados no servidor
    const produtos = {
        'Expresso Tradicional': 7.50,
        'Cappuccino Italiano': 12.00,
        'Expresso Descafeinado': 14.50,
        'Pão de Queijo Mineiro': 6.00,
        'Croissant de Manteiga': 11.00,
        'Cookie Double Chocolate': 8.00
    };

    let subtotal = 0;
    let temPao = false;

    // Calcular o valor dos produtos
    for (let i = 0; i < itens.length; i++) {
        const nome = itens[i].card_titulo;

        if (!produtos[nome]) {
            return res.status(400).json({
                mensagem: 'Produto inválido no pedido.'
            });
        }

        subtotal += produtos[nome];

        if (nome === 'Pão de Queijo Mineiro') {
            temPao = true;
        }
    }

    // Verificar se os cupons são válidos
    const cuponsPermitidos = [
        'festa_em_mminas',
        'gratiscoffe'
    ];

    if (
        new Set(cuponsUsados).size !== cuponsUsados.length ||
        cuponsUsados.some(cupom => !cuponsPermitidos.includes(cupom))
    ) {
        return res.status(400).json({
            mensagem: 'Cupom inválido.'
        });
    }

    // Calcular os descontos
    let desconto = 0;
    let entrega = 5;

    if (cuponsUsados.includes('festa_em_mminas')) {
        if (!temPao) {
            return res.status(400).json({
                mensagem: 'O cupom FESTA EM MINAS exige Pão de Queijo Mineiro.'
            });
        }

        desconto += subtotal / 10;
    }

    if (cuponsUsados.includes('gratiscoffe')) {
        if (subtotal + entrega <= 30) {
            return res.status(400).json({
                mensagem: 'O pedido precisa ser maior que R$ 30,00.'
            });
        }

        entrega = 0;
    }

    const valorTotal = Number(
        (subtotal + entrega - desconto).toFixed(2)
    );

    // Verificar se o cliente existe
    db.get(
        'SELECT id FROM clientes WHERE id = ?',
        [clienteId],
        (erro, cliente) => {
            if (erro) {
                console.error(erro.message);

                return res.status(500).json({
                    mensagem: 'Erro ao verificar cliente.'
                });
            }

            if (!cliente) {
                return res.status(404).json({
                    mensagem: 'Cliente não encontrado.'
                });
            }

            // Iniciar transação
            db.run('BEGIN IMMEDIATE TRANSACTION', (erro) => {
                if (erro) {
                    console.error(erro.message);

                    return res.status(500).json({
                        mensagem: 'Erro ao iniciar pedido.'
                    });
                }

                // Salvar pedido
                db.run(
                    'INSERT INTO pedidos (cliente_id, valor, valor_total) VALUES (?, ?, ?)',
                    [clienteId, valorTotal, valorTotal],
                    function (erro) {
                        if (erro) {
                            return cancelarPedido(
                                res,
                                erro,
                                'Erro ao salvar pedido.'
                            );
                        }

                        const pedidoId = this.lastID;

                        const registrarItens = (indice) => {
    const nomes = Object.keys(itensAgrupados);

    if (indice >= nomes.length) {
        return registrarCupom(0);
    }

    const nome = nomes[indice];
    const qtd = itensAgrupados[nome];

    db.get(
        'SELECT id, preco FROM produtos WHERE nome = ?',
        [nome],
        (erro, produto) => {
            if (erro || !produto) {
                return cancelarPedido(
                    res,
                    erro || new Error('Produto não encontrado.'),
                    'Erro ao buscar produto.'
                );
            }

            db.run(
                `INSERT INTO itens_pedido
                (pedido_id, produto_id, qtd, preco_u)
                VALUES (?, ?, ?, ?)`,
                [pedidoId, produto.id, qtd, produto.preco],
                (erro) => {
                    if (erro) {
                        return cancelarPedido(
                            res,
                            erro,
                            'Erro ao registrar itens do pedido.'
                        );
                    }

                    registrarItens(indice + 1);
                }
            );
        }
    );
};

                        // Registrar cupons utilizados
                        const registrarCupom = (indice) => {
                            if (indice >= cuponsUsados.length) {
                                return db.run(
                                    'COMMIT',
                                    (erro) => {
                                        if (erro) {
                                            return cancelarPedido(
                                                res,
                                                erro,
                                                'Erro ao finalizar pedido.'
                                            );
                                        }

                                        return res.status(200).json({
                                            mensagem: 'Pedido realizado com sucesso!',
                                            pedidoId: pedidoId,
                                            valorTotal: valorTotal
                                        });
                                    }
                                );
                            }

                            db.run(
                                `INSERT INTO cupons_utilizados
                                (cliente_id, cupom_nome, pedido_id)
                                VALUES (?, ?, ?)`,
                                [
                                    clienteId,
                                    cuponsUsados[indice],
                                    pedidoId
                                ],
                                (erro) => {
                                    if (erro) {
                                        if (erro.message.includes('UNIQUE constraint failed')) {
                                            return cancelarPedido(
                                                res,
                                                erro,
                                                'Você já utilizou um desses cupons!'
                                            );
                                        }

                                        return cancelarPedido(
                                            res,
                                            erro,
                                            'Erro ao registrar cupom.'
                                        );
                                    }

                                    registrarCupom(indice + 1);
                                }
                            );
                        };

                        registrarItens(0);
                    }
                );
            });
        }
    );
};

// Desfazer tudo caso ocorra algum erro
function cancelarPedido(res, erro, mensagem) {
    console.error(erro.message);

    db.run('ROLLBACK', () => {
        return res.status(400).json({
            mensagem: mensagem
        });
    });
}

module.exports = guardarpedido;
