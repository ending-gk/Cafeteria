const pesquisa = document.getElementById('pesquisa');
const lista = document.getElementById('lista-pedidos');

pesquisa.addEventListener('input', () => {
    const termo = pesquisa.value;

    fetch(`/pesquisar_pedidos?termo=${encodeURIComponent(termo)}`)
        .then(resposta => resposta.json())
        .then(pedidos => {
            lista.innerHTML = '';

            pedidos.forEach(pedido => {
                const tr = document.createElement('tr');

                tr.innerHTML = `
                    <td>#${pedido.id}</td>
                    <td>${pedido.nome_cliente}</td>
                    <td>${pedido.data_pedido}</td>
                    <td>R$ ${pedido.valor}</td>
                    <td>
                        ${pedido.entregue
                            ? '<span class="badge bg-success">Entregue</span>'
                            : '<span class="badge bg-warning text-dark">Não entregue</span>'}
                    </td>
                    <td>
                        <button class="btn btn-sm btn-danger btn-deletar">
                            <i class="bi bi-trash"></i>
                        </button>
                    </td>
                `;

                lista.appendChild(tr);
            });
        });
});

lista.addEventListener('click', (evento) => {
    const botao = evento.target.closest('.btn-deletar');

    if (!botao) {
        return;
    }

    const linha = botao.closest('tr');
    const id = linha.querySelector('td').textContent.replace('#', '');

    if (!confirm('Deseja realmente excluir este pedido?')) {
        return;
    }

    fetch(`/pedidos/${id}`, {
        method: 'DELETE'
    })
        .then(resposta => {
            if (!resposta.ok) {
                throw new Error('Erro ao excluir pedido.');
            }

            return resposta.json();
        })
        .then(dados => {
            if (dados.mensagem) {
                linha.remove();
            }
        })
        .catch(erro => {
            console.error(erro);
            alert('Não foi possível excluir o pedido.');
        });
});
