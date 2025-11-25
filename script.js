let cardContainer = document.querySelector(".card-container")
let dados = [];

// Função para buscar e carregar os dados do JSON
async function carregarDados() {
    let resposta = await fetch("data.json");
    dados = await resposta.json();
    renderizarCards(dados);
}

// Função principal da busca, chamada pelo botão
function iniciarBusca() {
    const termoBusca = document.querySelector('input[type="text"]').value.toLowerCase();

    if (!termoBusca) {
        renderizarCards(dados); // Se a busca estiver vazia, mostra todos os cards
        return;
    }

    const resultados = dados.filter(dado =>
        dado.nome.toLowerCase().includes(termoBusca) ||
        dado.descricao.toLowerCase().includes(termoBusca)
    );

    renderizarCards(resultados);
}

function renderizarCards(dados) {
    cardContainer.innerHTML = ""; // Limpa os cards existentes antes de renderizar novos
    for (let dado of dados) {
        let article = document.createElement("article");
        article.innerHTML = `
        <h2>${dado.nome}</h2>
        <p>${dado.data_criacao}</p>
        <p>${dado.descricao}</p>
        <a href="${dado.link}" target="_blank">Saiba mais</a>
        `

         cardContainer.appendChild(article)
    }
}

// Carrega os dados iniciais quando a página é carregada
carregarDados();