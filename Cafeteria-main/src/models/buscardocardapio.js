
const lista_cafe = document.getElementById('lista-cafes');
const lista_acompanhamentos = document.getElementById('lista-acompanhamentos');
const buscar_item = document.getElementById('buscar-item');

let produtos = [];

function criarCard(item) {
    return `
        <div class="col-12 col-md-6 col-lg-4">
            <div class="card h-100 card_item">
                <img class="card-img-top card_imagem"
                     src="/view/img/${item.imagem.split('/').pop()}"
                     alt="${item.nome}">

                <div class="card-body">
                    <h5 class="card-title card_titulo">${item.nome}</h5>
                    <p class="card-text card_texto">${item.descricao}</p>

                    <div class="d-flex justify-content-between align-items-center mt-3">
                        <span class="preco card_preco">
                            R$ ${Number(item.preco).toFixed(2).replace('.', ',')}
                        </span>
                    </div>
                </div>
            </div>
        </div>
    `;
}

function renderizarCardapio(lista) {
    lista_cafe.innerHTML = '';
    lista_acompanhamentos.innerHTML = '';

    lista.forEach((produto) => {
        const nome = produto.nome.toLowerCase();

        if (
            nome.includes('expresso') ||
            nome.includes('cappuccino')
        ) {
            lista_cafe.innerHTML += criarCard(produto);
        } else {
            lista_acompanhamentos.innerHTML += criarCard(produto);
        }
    });
}

async function carregarProdutos() {
    try {
        const resposta = await fetch('http://localhost:3000/produtos');

        if (!resposta.ok) {
            throw new Error('Não foi possível carregar os produtos.');
        }

        produtos = await resposta.json();

        renderizarCardapio(produtos);

    } catch (erro) {
        console.error('Erro ao carregar o cardápio:', erro);
    }
}

buscar_item.addEventListener('input', () => {
    const texto = buscar_item.value.toLowerCase().trim();

    const produtosFiltrados = produtos.filter(produto =>
        produto.nome.toLowerCase().includes(texto)
    );

    renderizarCardapio(produtosFiltrados);
});

carregarProdutos();
