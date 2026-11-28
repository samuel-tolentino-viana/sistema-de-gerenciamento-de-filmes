const generoFilme = document.getElementById('genero-do-filme');
const statusFilme = document.getElementById('status');

let generoSelecionado = 'Todos';
let statusSelecionado = 'todos';

generoFilme.addEventListener('change', (event) => {
    generoSelecionado = event.target.value === 'todos'
        ? 'Todos'
        : event.target.options[event.target.selectedIndex].text;

    filtrar();
});

statusFilme.addEventListener('change', (event) => {
    statusSelecionado = normalizar(event.target.value);
    filtrar();
});

function normalizar(texto) {
    return texto
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .toLowerCase()
        .trim();
}

function filtrar() {
    const catalogo = document.querySelector('.catalogo-filmes');
    const cardFilmes = [...catalogo.querySelectorAll('article')];

    for (let [index, card] of cardFilmes.entries()) {
        if (card.dataset.ordemOriginal === undefined) {
            card.dataset.ordemOriginal = index;
        }
    }

    // Ordenar pelas notas ou restaurar a ordem original
    if (
        statusSelecionado === 'maiores avaliacoes' ||
        statusSelecionado === 'menores avaliacoes'
    ) {
        const cardsComNota = cardFilmes.filter((card) => {
            const nota = card.dataset.notaDoFilme;

            return nota !== undefined &&
                nota.trim() !== '' &&
                Number.isFinite(Number(nota));
        });

        cardsComNota.sort((a, b) => {
            const notaA = Number(a.dataset.notaDoFilme);
            const notaB = Number(b.dataset.notaDoFilme);

            if (statusSelecionado === 'maiores avaliacoes') {
                return notaB - notaA;
            }

            return notaA - notaB;
        });

        // Colocar primeiro os cards com nota
        cardsComNota.forEach((card) => {
            catalogo.appendChild(card);
        });

        // Os cards sem nota ficam depois, na ordem original
        const cardsSemNota = cardFilmes
            .filter((card) => !cardsComNota.includes(card))
            .sort((a, b) => {
                return Number(a.dataset.ordemOriginal) -
                    Number(b.dataset.ordemOriginal);
            });

        cardsSemNota.forEach((card) => {
            catalogo.appendChild(card);
        });
    } else {
        // Restaurar a ordem original
        cardFilmes.sort((a, b) => {
            return Number(a.dataset.ordemOriginal) -
                Number(b.dataset.ordemOriginal);
        });

        cardFilmes.forEach((card) => {
            catalogo.appendChild(card);
        });
    }

    // Filtrar os cards por gênero e status
    for (const card of cardFilmes) {
        const correspondeGenero =
            generoSelecionado === 'Todos' ||
            card.dataset.genero === generoSelecionado;

        const estadoDoCard = normalizar(card.dataset.estadoDoFilme || '');

        let correspondeStatus;

        if (statusSelecionado === 'todos') {
            correspondeStatus = true;

        } else if (statusSelecionado === 'em breve') {
            correspondeStatus = card.classList.contains('card-new-film');

        } else if (
            statusSelecionado === 'maiores avaliacoes' ||
            statusSelecionado === 'menores avaliacoes'
        ) {
            const nota = card.dataset.notaDoFilme;

            correspondeStatus = nota !== undefined &&
                nota.trim() !== '' &&
                Number.isFinite(Number(nota));

        } else if (statusSelecionado === 'assistido') {
            correspondeStatus = estadoDoCard === 'assistido';

        } else if (statusSelecionado === 'nao assistido') {
            correspondeStatus = estadoDoCard === 'nao assistido';

        } else {
            correspondeStatus = false;
        }

        if (correspondeGenero && correspondeStatus) {
            card.classList.remove('desativar');
        } else {
            card.classList.add('desativar');
        }
    }
}