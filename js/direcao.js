const botoesSelecao = document.querySelectorAll('#select');
const areaFilmes = document.querySelector('.catalogo-filmes');

for (let botaoClicado of botoesSelecao) {
    botaoClicado.addEventListener('click', () => {
        for (let botao of botoesSelecao) {
            botao.classList.remove('selecionado');
        };
        botaoClicado.classList.add('selecionado');

        fetch('data/data.json')

            .then(resposta => {
                return resposta.json();
            })

            .then(dadosCompletos => {
                alterarHorientacao(dadosCompletos);
                alterarImagem(dadosCompletos);
            });

    });
};

function alterarHorientacao(dads) {
    const cards = document.querySelectorAll('.catalogo-filmes article');

    if (botoesSelecao[1].classList.contains('selecionado')) {
        areaFilmes.classList.add('controle-grid');
        for (let card of cards) {
            if (card.classList.contains('card-new-film')) continue;

            card.classList.add('horizontal');
        };

        for (let dadosDoJson of dads) {
            dadosDoJson.modoHorizontal = true;
        }
    } else {
        areaFilmes.classList.remove('controle-grid');
        for (let card of cards) {
            if (card.classList.contains('card-new-film')) continue;

            card.classList.remove('horizontal');
        };

        for (let dadosDoJson of dads) {
            dadosDoJson.modoHorizontal = false;
        };
    }
    console.log('Orientação alterada');
    console.log(typeof filtrar);
    filtrar();
};

function alterarImagem() {
    const cards = document.querySelectorAll('.catalogo-filmes article');

    for (let i = 0; i < cards.length; i++) {
        const card = cards[i];
        const imagem = card.querySelector('.filme-poster img');

        if (card.classList.contains('card-new-film')) {
            continue;
        }

        if (card.classList.contains('horizontal')) {
            imagem.src = card.dataset.posterHorizontal;
        } else {
            imagem.src = card.dataset.posterVertical;
        }
    }
};