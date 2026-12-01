
function mostrarPopup(mensagem, tipo = "info", aoFechar = null) {

    console.log("Popup inserido no DOM");

setTimeout(() => {
    console.log("Popup existe após 3 segundos:", document.querySelector(".popup-fundo"));
}, 3000);
    
    console.log("Pop-up chamado:", mensagem);

    let popupAntigo = document.querySelector(".popup-fundo");

    if (popupAntigo) {
        popupAntigo.remove();
    }

    let titulos = {
        sucesso: "Sucesso!",
        erro: "Ops! Algo deu errado.",
        aviso: "Atenção!",
        info: "Informação"
    };

    let icones = {
        sucesso: "bi-check-circle-fill",
        erro: "bi-x-circle-fill",
        aviso: "bi-exclamation-triangle-fill",
        info: "bi-info-circle-fill"
    };

    let titulo = titulos[tipo] || titulos.info;
    let icone = icones[tipo] || icones.info;

    let fundo = document.createElement("div");
    fundo.classList.add("popup-fundo");

    let caixa = document.createElement("div");
    caixa.classList.add("popup-caixa", "popup-" + tipo);

    caixa.innerHTML = `
        <div class="popup-icone">
            <i class="bi ${icone}"></i>
        </div>

        <h3>${titulo}</h3>

        <p class="popup-mensagem"></p>

        <button class="popup-botao">Entendi</button>
    `;

    caixa.querySelector(".popup-mensagem").textContent = mensagem;

    fundo.appendChild(caixa);
    document.body.appendChild(fundo);

    function fecharPopup() {
        fundo.remove();

        if (aoFechar) {
            aoFechar();
        }
    }

    caixa.querySelector(".popup-botao").addEventListener("click", fecharPopup);

    fundo.addEventListener("click", function(evento) {
        if (evento.target === fundo) {
            fecharPopup();
        }
    });
}
