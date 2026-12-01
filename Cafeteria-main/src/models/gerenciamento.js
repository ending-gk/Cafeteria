async function carregarProdutos() {
    const resposta = await fetch('http://localhost:3000/produtos');
    const produtos = await resposta.json();

    console.log(produtos);

    const lista = document.getElementById('lista-produtos');
    console.log(lista);
    lista.innerHTML = '';
    produtos.forEach(produto => {
        const card = document.createElement('div');
        card.className = 'col-12 col-md-6 col-xl-4';
        console.log(produto.imagem);
        console.log(produto.imagem);
        card.innerHTML = `
    <div class="card h-100">
        <div class="row g-0 h-100">
            <div class="col-4">
                <img src="${produto.imagem}" class="img-fluid h-100 w-100" style="object-fit: cover;">
            </div>

            <div class="col-8">
                <div class="card-body">
                    <h5 class="card-title">${produto.nome}</h5>
                    <p class="card-text">${produto.descricao}</p>
                    <p class="card-text">R$ ${produto.preco}</p>

                    <div class="d-flex gap-2 mt-3">
                        <button class="btn btn-danger" onclick="excluirProduto(${produto.id})">Excluir</button>
                    </div>
                </div>
            </div>
        </div>
    </div>
`;


lista.appendChild(card);
console.log(card);

});
}

async function excluirProduto(id) {
    const resposta = await fetch(`http://localhost:3000/produtos/${id}`, {
    method: 'DELETE'
});
    const dados = await resposta.json();

if (!resposta.ok) {
    mostrarPopup(dados.mensagem, 'erro');
    return;
}

mostrarPopup(dados.mensagem, 'sucesso', () => carregarProdutos());

}
carregarProdutos();

const formulario = document.getElementById('form-produto');

formulario.addEventListener('submit', async (evento) => {
    evento.preventDefault();
    const nome = document.getElementById('nome').value;
const descricao = document.getElementById('descricao').value;
const preco = document.getElementById('preco').value;
const imagem = document.getElementById('imagem').value;

const produto = {
    nome: nome,
    descricao: descricao,
    preco: Number(preco),
    imagem: imagem
};

const resposta = await fetch('http://localhost:3000/produtos', {
    method: 'POST',
    headers: {
        'Content-Type': 'application/json'
    },
    body: JSON.stringify(produto)
});

const dados = await resposta.json();

if (!resposta.ok) {
    mostrarPopup(dados.mensagem, 'erro');
    return;
}

mostrarPopup(dados.mensagem, 'sucesso', () => {
    formulario.reset();
    carregarProdutos();
})
});
