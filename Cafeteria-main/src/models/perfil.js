let nomeu = document.getElementById('nome-u');
let emailu = document.getElementById('e-mail-u');
let telefoneu = document.getElementById('telefone-u');
let listaU = JSON.parse(localStorage.getItem('usuarios')) || [];
let nomeLog = localStorage.getItem('clienteId');
const botaon = document.getElementById('bn');
const botaoe = document.getElementById('be');
const botaot = document.getElementById('bt');
const botaos = document.getElementById('bs')
async function poslogin() {
     nomeLog = localStorage.getItem('clienteId');
    if (nomeLog == null) {
        if (botaos) botaos.style.display = 'none';
        if (botaon) botaon.style.display = 'none';
        if (botaoe) botaoe.style.display = 'none';
        if (botaot) botaot.style.display = 'none';
    }
    else {
        if (botaos) botaos.style.display = 'block';
        if (botaon) botaon.style.display = 'block';
        if (botaoe) botaoe.style.display = 'block';
        if (botaot) botaot.style.display = 'block';
    }
    if (nomeLog != null) {
    try {
        const resposta = await fetch(`http://localhost:3000/clientes/${nomeLog}`);

        const cliente = await resposta.json();

        if (resposta.ok) {
            nomeu.textContent = cliente.nome;
            emailu.textContent = cliente.email;
            telefoneu.textContent = cliente.telefone;
        }

    } catch (erro) {
        console.error('Erro ao buscar os dados do cliente:', erro);
    }
}
    
    if (localStorage.getItem('clienteId') != null) {
        let sumir = document.getElementById('login-s');
        if (sumir) sumir.style.display = 'none';
    }

}
poslogin()
async function mudarnome() {
    let nn = prompt('escreva seu novo nome aqui');
    if(nn === null){
        return;
    }
    nn = nn.trim();

if (nn === '') {
    mostrarPopup('Digite um nome válido.', 'info');
    return;
}

const id = localStorage.getItem('clienteId');

if (id === null) {
    mostrarPopup('Faça login novamente.', 'erro');
    return;
}

try {
    const resposta = await fetch(`http://localhost:3000/clientes/${id}`, {
        method: 'PUT',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({
            nome: nn
        })
    });

    const dados = await resposta.json();

    if (!resposta.ok) {
        mostrarPopup(dados.mensagem, 'erro');
        return;
    }

   nomeu.textContent = nn;


mostrarPopup('Nome atualizado com sucesso!', 'sucesso');



} catch (erro) {
    console.error(erro);
    mostrarPopup('Erro ao atualizar o nome.', 'erro');
}

}
function sair() {
    console.log("A FUNÇÃO SAIR FOI EXECUTADA!");

    localStorage.removeItem('clienteId');
    window.location.href = '../../index.html';
}

//função de login//

const ap = document.getElementById('fl');
function aparecer() {
    ap.style.display = 'flex';
}
function fechar() {
    ap.style.display = 'none';
}
let nome = document.getElementById('nome');
let senha = document.getElementById('senha');
async function login() {
    console.log('A função login foi chamada!');
    try {
        const resposta = await fetch('http://localhost:3000/login', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                nome: nome.value,
                senha: senha.value
            })
        });

        const dados = await resposta.json();

        if (!resposta.ok) {
            mostrarPopup(dados.mensagem, 'erro');
            return;
        }

        localStorage.setItem('clienteId', dados.cliente.id);

        mostrarPopup('Login concluído com sucesso!', 'sucesso');

        fechar();
        poslogin();

    } catch (erro) {
        console.error(erro);
        mostrarPopup('Erro ao conectar com o servidor.', 'erro');
    }
}
if (localStorage.getItem('clienteId') != null) {
    let sumir = document.getElementById('login-s');
    if (sumir) sumir.style.display = 'none';
} else {
    let sumir = document.getElementById('login-s');
    if (sumir) sumir.style.display = 'block';
}

window.addEventListener('beforeunload', function() {
    console.log("A página está sendo descarregada!");
});