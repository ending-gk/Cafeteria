const botao_admin = document.getElementById('botao_admin');
const modal_admin = document.getElementById('modal_admin');
const codigo_admin = document.getElementById('codigo_admin');
const confirmar_admin = document.getElementById('confirmar_admin');
const fechar_modal_admin = document.getElementById('fechar_modal_admin');

// Abrir modal
botao_admin.addEventListener('click', () => {
    modal_admin.style.display = 'flex';
});

// Fechar modal
fechar_modal_admin.addEventListener('click', () => {
    modal_admin.style.display = 'none';
    codigo_admin.value = '';
});

confirmar_admin.addEventListener('click', async () => {
    const codigo = codigo_admin.value.trim();

    if (codigo == '') {
        mostrarPopup('Digite seu código de administrador!', 'aviso');
        return;
    }

    try {
        const resposta = await fetch('http://localhost:3000/administradores/verificar', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ codigo: codigo })
        });

        const dados = await resposta.json();

        if (!resposta.ok) {
            mostrarPopup(dados.mensagem, 'erro');
            return;
        }

        mostrarPopup('Acesso autorizado!', 'sucesso', () => {
            window.location.href = './adm/adm_pg_inicial.html';
        });

    } catch (erro) {
        console.error(erro);
        mostrarPopup('Não foi possível conectar ao servidor.', 'erro');
    }
});