console.log("Compras.JS carregou");
const comida = [
    {
        card_titulo: "Expresso Tradicional",
        card_texto: "Extraído na hora, encorpado e com crema densa.",
        card_preco: "R$ 7,50",
        card_imagem: "../img/cafe.jpeg"
    },
    {
        card_titulo: "Cappuccino Italiano",
        card_texto: "Equilíbrio perfeito entre expresso, leite vaporizado e canela.",
        card_preco: "R$ 12,00",
        card_imagem: "../img/expresso.jpeg"
    },
    {
        card_titulo: "Expresso Descafeinado",
        card_texto: "Todo o sabor e aroma do café tradicional, sem cafeína.",
        card_preco: "R$ 14,50",
        card_imagem: "../img/descafeinado.jpeg"
    },



    {
        card_titulo: "Pão de Queijo Mineiro",
        card_texto: "Receita artesanal com queijo canastra, servido quentinho.",
        card_preco: "R$ 6,00",
        card_imagem: "../img/pao_queijo.jpg"
    },
    {
        card_titulo: "Croissant de Manteiga",
        card_texto: "Massa folhada francesa super crocante e amanteigada.",
        card_preco: "R$ 11,00",
        card_imagem: "../img/Croissant.jpeg"
    },
    {
        card_titulo: "Cookie Double Chocolate",
        card_texto: "Bolachinha sabor chocolate com pedaços de chocolate ao leite.",
        card_preco: "R$ 8,00",
        card_imagem: "../img/cookie.jpeg"
    }
];
const cupons = [
    {
        cupon_codigo: 'FESTA EM MINAS',
        cupon_nome: 'festa_em_mminas'
    },
    {
        cupon_codigo: 'GRATISCOFFEE',
        cupon_nome: 'gratiscoffe'
    }
]
localStorage.setItem('carrinho_v', JSON.stringify([]));
ul = localStorage.getItem('clienteId');
let cuponsUsados = [];
let valorDescontoCupons = 0;
function add(nome) {
    let carrinho = localStorage.getItem('carrinho_v')
    if (ul == null) {
        mostrarPopup('faça o login ou crie uma conta para pedir algo', 'info');
    }
    else {
        for (let i = 0; i < comida.length; i++) {
            if (nome == comida[i].card_titulo) {
                if (carrinho == null) {
                    carrinho = [];
                }
                else {
                    carrinho = JSON.parse(carrinho)
                }

                carrinho.push(comida[i]);
                localStorage.setItem('carrinho_v', JSON.stringify(carrinho));
                somar()
            }
        }
    }

}
let total
function somar() {
    let carrinho = JSON.parse(localStorage.getItem('carrinho_v'))
    let soma = 0
    for (let i = 0; i < carrinho.length; i++) {
        let preco = carrinho[i].card_preco;
        preco = preco.replace("R$ ", "");
        preco = preco.replace(',', '.')
        preco = parseFloat(preco);
        soma += preco;
    }
    subtotal = document.getElementById('resumo-subtotal');
    subtotal.textContent = "R$ " + soma.toFixed(2);
    let entrega = 5
    total = entrega + soma;
    totala = document.getElementById('resumo-total');
    totala.textContent = "R$ " + total.toFixed(2);
    cupomAplicado = false
    document.getElementById('resumo-desconto').textContent = "- R$ 0,00";
    document.getElementById('resumo-entrega').textContent = "R$ 5,00";
    addi()
}

async function aplicarCupom() {
    if (localStorage.getItem('clienteId') == null) {
        mostrarPopup('Faça o login ou crie uma conta para utilizar cupons!', 'info');
        return;
    }

    let carrinho = JSON.parse(localStorage.getItem('carrinho_v')) || [];
    let codigo = document.getElementById('input-cupom').value.trim().toUpperCase();
    let achouCupom = false;

    for (let i = 0; i < cupons.length; i++) {
        if (codigo == cupons[i].cupon_codigo) {
            achouCupom = true;

            let nomeCupom = cupons[i].cupon_nome;

            const clienteId = localStorage.getItem('clienteId');

const resposta = await fetch(`http://localhost:3000/cupons/${clienteId}`);

const dados = await resposta.json();

if (!resposta.ok) {
    mostrarPopup('Não foi possível verificar seus cupons!', 'erro');
    return;
}

if (dados.cupons.includes(nomeCupom)) {
    mostrarPopup('Você já utilizou esse cupom anteriormente!', 'info');
    return;
}

            if (cuponsUsados.includes(nomeCupom)) {
                mostrarPopup('Esse cupom já foi utilizado neste pedido!', 'info');
                return;
            }

            if (nomeCupom == 'festa_em_mminas') {
                let temPao = false;
                let subtotalProdutos = 0;

                for (let c = 0; c < carrinho.length; c++) {
                    let preco = carrinho[c].card_preco.replace('R$ ', '').replace(',', '.');
                    subtotalProdutos += parseFloat(preco);

                    if (carrinho[c].card_titulo == 'Pão de Queijo Mineiro') {
                        temPao = true;
                    }
                }

                if (temPao) {
                    const desconto = subtotalProdutos / 10;

                    total -= desconto;
                    valorDescontoCupons += desconto;

                    document.getElementById('resumo-desconto').textContent =
                        "- R$ " + valorDescontoCupons.toFixed(2);

                    document.getElementById('resumo-total').textContent =
                        "R$ " + total.toFixed(2);

                    cuponsUsados.push(nomeCupom);
                }
                else {
                    mostrarPopup('Esse cupom exige a compra de Pão de Queijo Mineiro!', 'info');
                }
            }

            if (nomeCupom == 'gratiscoffe') {
                let subtotalProdutos = 0;

                for (let c = 0; c < carrinho.length; c++) {
                    let preco = carrinho[c].card_preco.replace('R$ ', '').replace(',', '.');
                    subtotalProdutos += parseFloat(preco);
                }

                if (subtotalProdutos + 5 > 30) {
                    total -= 5;

                    document.getElementById('resumo-total').textContent =
                        "R$ " + total.toFixed(2);

                    document.getElementById('resumo-entrega').textContent = "R$ 0.00";

                    cuponsUsados.push(nomeCupom);
                }
                else {
                    mostrarPopup('O valor do pedido deve ser maior do que 30 reais!', 'info');
                }
            }

            return;
        }
    }

    if (achouCupom == false) {
        mostrarPopup('Você não digitou nenhum cupom ou o cupom digitado não existe!', 'erro');
    }
}

function addi(){
    let carrinho = JSON.parse(localStorage.getItem('carrinho_v'))
    document.getElementById('lista-carrinho').innerHTML ='';
    for(let p=0;p<carrinho.length;p++){
        document.getElementById('lista-carrinho').innerHTML += '<p>'+carrinho[p].card_titulo+'</p>'
        document.getElementById('lista-carrinho').innerHTML += '<button onclick="remover(\'' + carrinho[p].card_titulo + '\')">' +'retirar'+ '</button>'

    }
}
function remover(nome){
    let carrinho = JSON.parse(localStorage.getItem('carrinho_v'))
    for(let pe=0;pe<carrinho.length;pe++){
        if(carrinho[pe].card_titulo==nome){
            carrinho.splice(pe,1);
            localStorage.setItem('carrinho_v', JSON.stringify(carrinho));
            somar();
            addi();
            break;
        }
    }
}
async function finalizarPedido() {
    let lista = document.getElementById('lista-carrinho');

    if (localStorage.getItem('clienteId') == null) {
        mostrarPopup('Faça o login ou crie uma conta para finalizar o pedido!', 'info');
        return;
    }

    let carrinho = JSON.parse(localStorage.getItem('carrinho_v')) || [];

    if (carrinho.length === 0) {
        mostrarPopup('Faça um pedido primeiro!', 'info');
        return;
    }

    try {
        const resposta = await fetch('http://localhost:3000/pedidos', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                clienteId: localStorage.getItem('clienteId'),
                itens: carrinho,
                cupons: cuponsUsados
            })
        });

        const dados = await resposta.json();

        if (!resposta.ok) {
            mostrarPopup(dados.mensagem, 'erro');
            return;
        }

       mostrarPopup('Pedido realizado com sucesso!', 'sucesso', () => {
    localStorage.removeItem('carrinho_v');
});

    } catch (erro) {
        console.error('Erro ao finalizar pedido:', erro);
        mostrarPopup('Não foi possível finalizar o pedido!', 'erro');
    }
}
