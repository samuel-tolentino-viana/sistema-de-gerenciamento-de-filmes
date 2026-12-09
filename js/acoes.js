const irAFilmes = document.getElementById('levar-aos-filmes');
const notas = document.getElementById('notas');
const assistidos = document.getElementById('assistidos');
const naoAssistidos = document.getElementById('nao-assistidos');
const catalogoDefilmes = document.querySelector('.catalogo-filmes');
const selecaoCategoria = document.getElementById('genero-do-filme');
const selecaoStatus = document.querySelector('#status');

irAFilmes.addEventListener('click', () => {
    selecaoCategoria.value = 'todos';
    selecaoCategoria.dispatchEvent(new Event('change'));
    selecaoStatus.value = 'todos';
    selecaoStatus.dispatchEvent(new Event('change'));
    rolarAosFilmes();
});

notas.addEventListener('click', () => {
    selecaoStatus.value = 'maiores avaliacoes';
    selecaoStatus.dispatchEvent(new Event('change'));
    rolarAosFilmes();
});

assistidos.addEventListener('click', () => {
    selecaoStatus.value = 'assistido';
    selecaoStatus.dispatchEvent(new Event('change'));
    rolarAosFilmes();
});

naoAssistidos.addEventListener('click', () => {
    selecaoStatus.value = 'nao assistido';
    selecaoStatus.dispatchEvent(new Event('change'));
    rolarAosFilmes();
});

function rolarAosFilmes() {
    const posicao = catalogoDefilmes.getBoundingClientRect().top + window.scrollY;

    window.scrollTo({
        top: posicao - 120,
        behavior: 'smooth'
    });
};

function alterarInformacoes(dads) {
    const numeroParaAlterar = document.querySelectorAll('.info-ativid .numero');

    // Quantidade total de títulos
    numeroParaAlterar[0].innerHTML = dads.length + 2;

    // Filmes que possuem nota
    const mediaNotas = dads.filter((filme) => {
        return filme.notaDoFilme !== undefined &&
            filme.notaDoFilme !== '' &&
            Number.isFinite(Number(filme.notaDoFilme));
    });

    let soma = 0;

    for (let todasNotas of mediaNotas) {
        soma += Number(todasNotas.notaDoFilme);
    }

    // Evita divisão por zero
    const media = mediaNotas.length > 0
        ? soma / mediaNotas.length
        : 0;

    numeroParaAlterar[1].innerHTML = media.toFixed(2);

    // Quantidade de assistidos
    const assistidos = dads.filter((filme) => {
        return filme.estadoDoFilme === 'Assistido';
    }).length;

    numeroParaAlterar[2].innerHTML = assistidos;

    // Quantidade de não assistidos
    const naoAssistidos = dads.filter((filme) => {
        return filme.estadoDoFilme === 'Não Assistido';
    }).length;

    numeroParaAlterar[3].innerHTML = naoAssistidos;
}
